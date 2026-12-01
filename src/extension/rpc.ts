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
import type {
  AggregateResponse,
  ApolloClientDevtoolsMessage,
  MessageTarget,
} from "./messages";
import { MessageType } from "./messages";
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
import type { Observable, Subscription } from "rxjs";
import {
  defer,
  EMPTY,
  filter,
  firstValueFrom,
  fromEvent,
  map,
  merge,
  NEVER,
  take,
  takeUntil,
  takeWhile,
  tap,
  throwError,
  timeout,
} from "rxjs";
import { getAbortError } from "./errors";
import { throwOnAbort } from "./operators";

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
      const { target, signal } = this;

      if (target) {
        return Promise.reject(
          new Error("Cannot aggregate a request with client target")
        );
      }

      if (signal?.aborted) {
        return Promise.reject(getAbortError(signal));
      }

      const id = createId();

      const response$ = adapter.messages$.pipe(
        filter(
          (
            message
          ): message is Extract<
            ApolloClientDevtoolsMessage,
            {
              type:
                | MessageType.AggregateResponse
                | MessageType.PostMessageError;
            }
          > =>
            message.type === MessageType.AggregateResponse
              ? message.target.id === id
              : message.type === MessageType.PostMessageError &&
                message.sourceId === id
        ),
        take(1),
        map((message): SafeAny => {
          if (message.type === MessageType.PostMessageError) {
            throw deserializeError(message.error);
          }

          const { results } = message as AggregateResponse<RPCResponseMessage>;

          return results.map((result) => {
            if ("error" in result) {
              throw deserializeError(result.error);
            }

            return result.result;
          });
        })
      );

      // Subscribed after response$ so a synchronous response isn't missed
      const send$ = defer(() => {
        adapter.postMessage({
          type: MessageType.RPCRequest,
          target: { type: "aggregate", id },
          id,
          name,
          params,
        });

        return EMPTY;
      });

      return firstValueFrom(
        merge(response$, send$).pipe(
          timeout({
            first: this.timeout,
            with: () => throwError(() => new Error(RPC_MESSAGE_TIMEOUT)),
          }),
          rejectOnAbort(signal)
        )
      );
    },
    request(name, ...params) {
      const { target, signal } = this;

      if (signal?.aborted) {
        return Promise.reject(getAbortError(signal));
      }

      const id = createId();

      const response$ = adapter.messages$.pipe(
        filter(
          (
            message
          ): message is Extract<
            ApolloClientDevtoolsMessage,
            { type: MessageType.RPCResponse | MessageType.PostMessageError }
          > =>
            (message.type === MessageType.RPCResponse ||
              message.type === MessageType.PostMessageError) &&
            message.sourceId === id
        ),
        take(1),
        map((message): SafeAny => {
          if ("error" in message) {
            throw deserializeError(message.error);
          }

          return message.result;
        })
      );

      // Subscribed after response$ so a synchronous response isn't missed
      const send$ = defer(() => {
        adapter.postMessage({
          type: MessageType.RPCRequest,
          target,
          id,
          name,
          params,
        });

        return EMPTY;
      });

      return firstValueFrom(
        merge(response$, send$).pipe(
          timeout({
            first: this.timeout,
            with: () => throwError(() => new Error(RPC_MESSAGE_TIMEOUT)),
          }),
          rejectOnAbort(signal)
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
        filter(
          (
            message
          ): message is Extract<
            ApolloClientDevtoolsMessage,
            {
              type:
                | MessageType.RPCStreamChunk
                | MessageType.RPCTerminateStream
                | MessageType.PostMessageError;
            }
          > =>
            message.type === MessageType.PostMessageError
              ? message.sourceId === streamId
              : (message.type === MessageType.RPCStreamChunk ||
                  message.type === MessageType.RPCTerminateStream) &&
                message.streamId === streamId
        ),
        map((message) => {
          if (message.type === MessageType.PostMessageError) {
            throw deserializeError(message.error);
          }

          return message;
        }),
        takeWhile((message) => message.type === MessageType.RPCStreamChunk),
        map((message) => message.value as SafeAny)
      );

      // Subscribed after values$ so a synchronous chunk isn't missed
      const send$ = defer(() => {
        adapter.postMessage({
          type: MessageType.RPCStartStream,
          target,
          id: streamId,
          name,
          params,
        });

        return EMPTY;
      });

      const abort$ = signal
        ? fromEvent(signal, "abort").pipe(tap(terminate))
        : NEVER;

      return new ReadableStream({
        start: (controller) => {
          if (signal?.aborted) {
            return controller.close();
          }

          subscription = merge(values$, send$)
            .pipe(takeUntil(abort$))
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

    const unsubscribe = adapter.on(MessageType.RPCRequest, async (message) => {
      if (message.name !== name) {
        return;
      }

      const { id, params } = message;

      try {
        const result = await Promise.resolve(
          handler(...(params as Parameters<RPCRequest[TName]>))
        );
        if (options.signal?.aborted) return;

        adapter.postMessage({
          type: MessageType.RPCResponse,
          target: message.target,
          sourceId: id,
          result,
        });
      } catch (e) {
        if (options.signal?.aborted) return;

        adapter.postMessage({
          type: MessageType.RPCResponse,
          target: message.target,
          sourceId: id,
          error: serializeError(e),
        });
      }
    });

    const cleanup = () => {
      listeners.delete(name);
      unsubscribe();
      unsubscribeDisconnect();
    };

    options.signal?.addEventListener("abort", cleanup, { once: true });
    const unsubscribeDisconnect = adapter.onDisconnect(cleanup);

    return cleanup;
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

    const cleanupFnsByStreamId = new Map<string, () => void>();

    const cleanupAll = () => {
      cleanupFnsByStreamId.forEach((cleanup) => cleanup());
    };

    const unsubscribeDevtoolsDisconnected = adapter.on(
      MessageType.DevtoolsDisconnected,
      cleanupAll
    );

    const unsubscribeTerminate = adapter.on(
      MessageType.RPCTerminateStream,
      ({ streamId }) => {
        cleanupFnsByStreamId.get(streamId)?.();
      }
    );

    const unsubscribeStream = adapter.on(
      MessageType.RPCStartStream,
      (message) => {
        if (message.name !== name) return;

        const { id: streamId, params } = message;
        let closed = false;

        function push(value: ReturnType<RPCStream[TName]>) {
          if (closed) {
            return;
          }

          postMessage({ type: MessageType.RPCStreamChunk, streamId, value });
        }

        function close() {
          if (closed) {
            return;
          }

          cleanupFnsByStreamId.get(streamId)?.();
          postMessage({
            type: MessageType.RPCTerminateStream,
            streamId,
          });
        }

        let cleanup: (() => void) | void = undefined;
        cleanupFnsByStreamId.set(streamId, () => {
          closed = true;
          cleanup?.();
          cleanupFnsByStreamId.delete(streamId);
        });

        cleanup = handler(
          { push, close },
          ...(params as Parameters<RPCStream[TName]>)
        );

        if (closed) cleanup?.();
      }
    );

    const cleanup = () => {
      cleanupAll();
      listeners.delete(name);
      unsubscribeStream();
      unsubscribeTerminate();
      unsubscribeDevtoolsDisconnected();
      unsubscribeDisconnect();
    };
    options.signal?.addEventListener("abort", cleanup, { once: true });
    const unsubscribeDisconnect = adapter.onDisconnect(cleanup);

    return cleanup;
  };
}

function rejectOnAbort<T>(signal: AbortSignal | undefined) {
  return (source: Observable<T>) =>
    signal ? source.pipe(takeUntil(throwOnAbort(signal))) : source;
}
