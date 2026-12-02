import type { JSONObject } from "../application/types/json";
import type {
  ApolloClientInfo,
  EmbeddedExplorerResponse,
  ErrorCodes,
  ExplorerRequest,
  NoInfer,
  SafeAny,
} from "@/types";
import { createId } from "../utils/createId";
import { RPC_MESSAGE_TIMEOUT } from "./errorMessages";
import { deserializeError, serializeError } from "./errorSerialization";
import type { MessageAdapter } from "./messageAdapters";
import type { AggregateResponse, MessageTarget } from "./messages";
import { isMessageType, MessageType } from "./messages";
import type {
  MutationV3Details,
  QueryV3Details,
  MemoryInternalsV3,
} from "./tab/v3/types";
import type {
  MutationV4Details,
  QueryV4Details,
  MemoryInternalsV4,
} from "./tab/v4/types";
import type { CacheWrite } from "./tab/shared/types";
import type { Subscription } from "rxjs";
import {
  catchError,
  defer,
  endWith,
  filter,
  finalize,
  firstValueFrom,
  map,
  mergeMap,
  Observable,
  of,
  take,
  takeUntil,
  takeWhile,
  tap,
  throwError,
  timeout,
} from "rxjs";
import { getAbortError } from "./errors";
import type { SerializedErrorLike } from "./errors";
import {
  filterMessageType,
  sendWith,
  throwOnAbort,
  throwOnPostMessageError,
  fromAbortSignal,
  takeUntilAborted,
} from "./operators";

export type RPCRequest = {
  getClient(): ApolloClientInfo | null;
  getV3Queries(): QueryV3Details[];
  getV4Queries(): QueryV4Details[];
  getV3Mutations(): MutationV3Details[];
  getV4Mutations(): MutationV4Details[];
  getCache(): JSONObject;
  getErrorCodes(version: string): Promise<ErrorCodes | undefined>;
  getV3MemoryInternals(): MemoryInternalsV3 | undefined;
  getV4MemoryInternals(): MemoryInternalsV4 | undefined;
};

export interface RPCStream {
  cacheWrite(): CacheWrite;
  executeOperation(request: ExplorerRequest): EmbeddedExplorerResponse;
}

export interface RpcClient {
  readonly timeout: number;
  readonly signal?: AbortSignal;
  readonly target?: MessageTarget;
  withClientId: (clientId: string) => RpcClient;
  withTimeout: (timeoutMs: number) => RpcClient;
  withSignal: (abortSignal?: AbortSignal) => RpcClient;
  aggregate: <TName extends keyof RPCRequest & string>(
    name: TName,
    ...params: Parameters<RPCRequest[TName]>
  ) => Promise<Array<Awaited<ReturnType<RPCRequest[TName]>>>>;
  request: <TName extends keyof RPCRequest & string>(
    name: TName,
    ...params: Parameters<RPCRequest[TName]>
  ) => Promise<Awaited<ReturnType<RPCRequest[TName]>>>;
  stream: <TName extends keyof RPCStream & string>(
    name: TName,
    ...params: Parameters<RPCStream[TName]>
  ) => ReadableStream<ReturnType<RPCStream[TName]>>;
}

export interface RPCErrorResponseMessage {
  type: MessageType.RPCResponse;
  target: MessageTarget | undefined;
  sourceId: string;
  error: { name?: string; message: string; stack?: string };
}

export interface RPCSuccessResponseMessage<Result = unknown> {
  type: MessageType.RPCResponse;
  target: MessageTarget | undefined;
  sourceId: string;
  result: Result;
}

export interface RPCRequestMessage<Params extends SafeAny[] = unknown[]> {
  type: MessageType.RPCRequest;
  id: string;
  target?: MessageTarget;
  name: string;
  params: Params;
}

export interface RPCStreamStartMessage<Params extends any[] = unknown[]> {
  type: MessageType.RPCStartStream;
  target: MessageTarget | undefined;
  id: string;
  name: string;
  params: Params;
}

export interface RPCTerminateStreamMessage {
  type: MessageType.RPCTerminateStream;
  target?: MessageTarget;
  streamId: string;
  error?: SerializedErrorLike;
}

export interface RPCStreamChunkMessage<Value = unknown> {
  type: MessageType.RPCStreamChunk;
  streamId: string;
  value: Value;
}

export type RPCResponseMessage<Result = unknown> =
  | RPCSuccessResponseMessage<Result>
  | RPCErrorResponseMessage;

const DEFAULT_TIMEOUT = 30_000;

export function createRpcClient(adapter: MessageAdapter): RpcClient {
  return {
    timeout: DEFAULT_TIMEOUT,
    withClientId(clientId) {
      return { ...this, target: { type: "client", clientId } };
    },
    withTimeout(timeoutMs) {
      return { ...this, timeout: timeoutMs };
    },
    withSignal(signal?: AbortSignal) {
      return { ...this, signal };
    },
    aggregate(name, ...params) {
      if (this.target) {
        return Promise.reject(
          new Error("Cannot aggregate a request with client target")
        );
      }

      const id = createId();

      const response$ = adapter.messages$.pipe(
        throwOnPostMessageError(id),
        filterMessageType(MessageType.AggregateResponse),
        filter((message) => message.target.id === id),
        take(1),
        map((message): SafeAny => {
          const { results } = message as AggregateResponse<RPCResponseMessage>;

          return results.map(getResult);
        })
      );

      return toPromise(
        this,
        response$.pipe(
          sendWith(adapter, {
            type: MessageType.RPCRequest,
            target: { type: "aggregate", id },
            id,
            name,
            params,
          })
        )
      );
    },
    request(name, ...params) {
      const id = createId();

      const response$ = adapter.messages$.pipe(
        throwOnPostMessageError(id),
        filterMessageType(MessageType.RPCResponse),
        filter((message) => message.sourceId === id),
        take(1),
        map(getResult)
      );

      return toPromise(
        this,
        response$.pipe(
          sendWith(adapter, {
            type: MessageType.RPCRequest,
            target: this.target,
            id,
            name,
            params,
          })
        )
      );
    },
    stream(name, ...params) {
      const streamId = createId();
      const { signal, target } = this;
      let subscription: Subscription | undefined;

      function terminate() {
        adapter.postMessage({
          type: MessageType.RPCTerminateStream,
          target,
          streamId,
        });
      }

      const values$ = adapter.messages$.pipe(
        throwOnPostMessageError(streamId),
        filterMessageType(
          MessageType.RPCStreamChunk,
          MessageType.RPCTerminateStream
        ),
        filter((message) => message.streamId === streamId),
        tap((message) => {
          if (
            message.type === MessageType.RPCTerminateStream &&
            message.error
          ) {
            throw deserializeError(message.error);
          }
        }),
        takeWhile((message) => message.type === MessageType.RPCStreamChunk),
        map((message) => message.value as SafeAny)
      );

      return new ReadableStream({
        start: (controller) => {
          if (signal?.aborted) {
            return controller.close();
          }

          subscription = values$
            .pipe(
              sendWith(adapter, {
                type: MessageType.RPCStartStream,
                target,
                id: streamId,
                name,
                params,
              }),
              takeUntil(fromAbortSignal(signal).pipe(tap(terminate)))
            )
            .subscribe({
              next: (value) => controller.enqueue(value),
              error: (error) => controller.error(error),
              complete: () => controller.close(),
            });
        },
        cancel: () => {
          subscription?.unsubscribe();
          terminate();
        },
      });
    },
  };
}

export function createRpcHandler(adapter: MessageAdapter) {
  const listeners = new Set<string>();

  return function <TName extends keyof RPCRequest & string>(
    name: TName,
    handler: (
      ...params: Parameters<RPCRequest[TName]>
    ) =>
      | NoInfer<Awaited<ReturnType<RPCRequest[TName]>>>
      | Promise<NoInfer<Awaited<ReturnType<RPCRequest[TName]>>>>,
    options: { signal?: AbortSignal } = {}
  ) {
    if (listeners.has(name)) {
      throw new Error("Only one rpc handler can be registered per type");
    }

    listeners.add(name);

    const subscription = adapter.messages$
      .pipe(
        filterMessageType(MessageType.RPCRequest),
        filter((message) => message.name === name),
        mergeMap((message) =>
          defer(async () =>
            handler(...(message.params as Parameters<RPCRequest[TName]>))
          ).pipe(
            map((result) => ({ result })),
            catchError((error) => of({ error: serializeError(error) })),
            map(
              (response): RPCResponseMessage => ({
                type: MessageType.RPCResponse,
                target: message.target,
                sourceId: message.id,
                ...response,
              })
            )
          )
        ),
        takeUntilAborted(options.signal),
        finalize(() => listeners.delete(name))
      )
      .subscribe((response) => {
        try {
          adapter.postMessage(response);
        } catch (e) {
          if (options.signal?.aborted) return;

          adapter.postMessage({
            type: MessageType.RPCResponse,
            target: response.target,
            sourceId: response.sourceId,
            error: serializeError(e),
          });
        }
      });

    return () => subscription.unsubscribe();
  };
}

export function createRpcStreamHandler(adapter: MessageAdapter) {
  const listeners = new Set<string>();

  // In case messages in the stream get pushed very fast, we want to keep the
  // source app fast so we process the messages async
  const messageQueue: Array<RPCStreamChunkMessage | RPCTerminateStreamMessage> =
    [];
  const schedule =
    typeof requestIdleCallback === "function"
      ? requestIdleCallback
      : setTimeout;
  let scheduled = false;

  function processQueue() {
    if (scheduled || !messageQueue.length) {
      return;
    }

    scheduled = true;
    schedule(() => {
      scheduled = false;
      const message = messageQueue.shift();

      if (message) {
        adapter.postMessage(message);
      }

      processQueue();
    });
  }

  function postMessage(
    message: RPCStreamChunkMessage | RPCTerminateStreamMessage
  ) {
    messageQueue.push(message);
    processQueue();
  }

  return function <TName extends keyof RPCStream & string>(
    name: TName,
    handler: (
      controller: {
        push: (value: ReturnType<RPCStream[TName]>) => void;
        close: () => void;
      },
      ...params: Parameters<RPCStream[TName]>
    ) => (() => void) | void,
    options: { signal?: AbortSignal } = {}
  ) {
    if (listeners.has(name)) {
      throw new Error("Only one rpc handler can be registered per type");
    }

    listeners.add(name);

    const subscription = adapter.messages$
      .pipe(
        filterMessageType(MessageType.RPCStartStream),
        filter((message) => message.name === name),
        mergeMap(({ id: streamId, params }) => {
          // Stops the stream without sending a terminate message back
          const stop$ = adapter.messages$.pipe(
            filter(
              (message) =>
                isMessageType(message, MessageType.DevtoolsDisconnected) ||
                (isMessageType(message, MessageType.RPCTerminateStream) &&
                  message.streamId === streamId)
            ),
            // Also stop when the adapter disconnects
            endWith(undefined),
            take(1)
          );

          return new Observable<ReturnType<RPCStream[TName]>>((subscriber) =>
            handler(
              {
                push: (value) => subscriber.next(value),
                close: () => subscriber.complete(),
              },
              ...(params as Parameters<RPCStream[TName]>)
            )
          ).pipe(
            map(
              (value): RPCStreamChunkMessage => ({
                type: MessageType.RPCStreamChunk,
                streamId,
                value,
              })
            ),
            endWith<RPCStreamChunkMessage | RPCTerminateStreamMessage>({
              type: MessageType.RPCTerminateStream,
              streamId,
            }),
            catchError((error) =>
              of<RPCTerminateStreamMessage>({
                type: MessageType.RPCTerminateStream,
                streamId,
                error: serializeError(error),
              })
            ),
            takeUntil(stop$)
          );
        }),
        takeUntilAborted(options.signal),
        finalize(() => listeners.delete(name))
      )
      .subscribe(postMessage);

    return () => subscription.unsubscribe();
  };
}

function toPromise<T>(
  { signal, timeout: timeoutMs }: RpcClient,
  source: Observable<T>
): Promise<T> {
  if (signal?.aborted) {
    return Promise.reject(getAbortError(signal));
  }

  return firstValueFrom(
    source.pipe(
      timeout({
        first: timeoutMs,
        with: () => throwError(() => new Error(RPC_MESSAGE_TIMEOUT)),
      }),
      rejectOnAbort(signal)
    )
  );
}

function getResult(response: RPCResponseMessage): SafeAny {
  if ("error" in response) {
    throw deserializeError(response.error);
  }

  return response.result;
}

function rejectOnAbort<T>(signal: AbortSignal | undefined) {
  return (source: Observable<T>) =>
    signal ? source.pipe(takeUntil(throwOnAbort(signal))) : source;
}
