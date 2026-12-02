import type { Observable } from "rxjs";
import {
  defer,
  EMPTY,
  filter,
  fromEvent,
  map,
  merge,
  NEVER,
  of,
  takeUntil,
  tap,
} from "rxjs";
import type { ApolloClientDevtoolsMessage, DevtoolsMessage } from "./messages";
import { isMessageType, MessageType } from "./messages";
import { getAbortError } from "./errors";
import { deserializeError } from "./errorSerialization";
import type { MessageAdapter } from "./messageAdapters";

export function filterMessageType<const TMessageType extends MessageType>(
  ...types: TMessageType[]
) {
  return (observable: Observable<ApolloClientDevtoolsMessage>) =>
    observable.pipe(
      filter(
        (
          message
        ): message is Extract<
          ApolloClientDevtoolsMessage,
          { type: TMessageType }
        > => (types as MessageType[]).includes(message.type)
      )
    );
}

export function fromAbortSignal(signal: AbortSignal | undefined) {
  if (!signal) return NEVER;

  return defer(() =>
    signal.aborted ? of(undefined) : fromEvent(signal, "abort")
  );
}

export function takeUntilAborted<T>(signal: AbortSignal | undefined) {
  return (observable: Observable<T>) =>
    observable.pipe(takeUntil(fromAbortSignal(signal)));
}

export function throwOnAbort(signal: AbortSignal) {
  return fromAbortSignal(signal).pipe(
    map(() => {
      throw getAbortError(signal);
    })
  );
}

// Sends the message after subscribing to the source so a synchronous response
// isn't missed
export function sendWith<T>(adapter: MessageAdapter, message: DevtoolsMessage) {
  return (source: Observable<T>) =>
    merge(
      source,
      defer(() => {
        adapter.postMessage(message);
        return EMPTY;
      })
    );
}

export function throwOnPostMessageError(id: string) {
  return (source: Observable<ApolloClientDevtoolsMessage>) =>
    source.pipe(
      tap((message) => {
        if (
          isMessageType(message, MessageType.PostMessageError) &&
          message.sourceId === id
        ) {
          throw deserializeError(message.error);
        }
      })
    );
}
