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
import type { Observable } from "rxjs";
import {
  defer,
  EMPTY,
  filter,
  firstValueFrom,
  map,
  merge,
  take,
  takeUntil,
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
      const { target, timeout, signal } = this;

      if (target) {
        return Promise.reject(
          new Error("Cannot aggregate a request with client target")
        );
      }

      if (signal?.aborted) {
        return Promise.reject(getAbortError(signal));
      }

      return new Promise<SafeAny>((resolve, reject) => {
        const id = createId();

        const timeoutId = setTimeout(() => {
          cleanup();
          reject(new Error(RPC_MESSAGE_TIMEOUT));
        }, timeout);

        function handleAbort() {
          cleanup();
          reject(getAbortError(signal!));
        }

        function cleanup() {
          clearTimeout(timeoutId);
          removeListener();
          signal?.removeEventListener("abort", handleAbort);
        }

        const removeListener = adapter.addListener((rawMessage) => {
          if (
            rawMessage.type === MessageType.PostMessageError &&
            rawMessage.sourceId === id
          ) {
            reject(deserializeError(rawMessage.error));
            return cleanup();
          }

          if (
            rawMessage.type !== MessageType.AggregateResponse ||
            rawMessage.target.id !== id
          ) {
            return;
          }

          const message = rawMessage as AggregateResponse<RPCResponseMessage>;

          const results: unknown[] = [];
          for (const result of message.results) {
            if ("error" in result) {
              reject(deserializeError(result.error));
              break;
            } else {
              results.push(result.result);
            }
          }

          resolve(results);
          cleanup();
        });

        signal?.addEventListener("abort", handleAbort, { once: true });

        try {
          adapter.postMessage({
            type: MessageType.RPCRequest,
            target: { type: "aggregate", id },
            id,
            name,
            params,
          });
        } catch (error) {
          cleanup();
          reject(error);
        }
      });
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
      let removeListener!: () => void;
      let streamController!: ReadableStreamDefaultController;

      function handleAbort() {
        cleanup();
        streamController.close();
      }

      function cleanup() {
        removeListener();
        signal?.removeEventListener("abort", handleAbort);
        adapter.postMessage({
          type: MessageType.RPCTerminateStream,
          target,
          streamId,
        });
      }

      return new ReadableStream({
        start: (controller) => {
          streamController = controller;

          if (signal?.aborted) {
            return controller.close();
          }

          removeListener = adapter.addListener((message) => {
            if (
              message.type === MessageType.PostMessageError &&
              message.sourceId === streamId
            ) {
              removeListener();
              signal?.removeEventListener("abort", handleAbort);
              return controller.error(deserializeError(message.error));
            }

            if (
              message.type === MessageType.RPCTerminateStream &&
              message.streamId === streamId
            ) {
              removeListener();
              signal?.removeEventListener("abort", handleAbort);
              return controller.close();
            }

            if (
              message.type === MessageType.RPCStreamChunk &&
              message.streamId === streamId
            ) {
              controller.enqueue(message.value as any);
            }
          });

          try {
            adapter.postMessage({
              type: MessageType.RPCStartStream,
              target,
              id: streamId,
              name,
              params,
            });
          } catch (error) {
            removeListener();
            return controller.error(error);
          }

          signal?.addEventListener("abort", handleAbort, { once: true });
        },
        cancel: cleanup,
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
