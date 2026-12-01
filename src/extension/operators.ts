import type { Observable } from "rxjs";
import { defer, EMPTY, filter, fromEvent, map, merge } from "rxjs";
import type {
  ApolloClientDevtoolsMessage,
  DevtoolsMessage,
  MessageType,
} from "./messages";
import { isMessageType } from "./messages";
import { getAbortError } from "./errors";
import type { MessageAdapter } from "./messageAdapters";

export function ofMessageType<TMessageType extends MessageType>(
  type: TMessageType
) {
  return (observable: Observable<ApolloClientDevtoolsMessage>) =>
    observable.pipe(filter((message) => isMessageType(message, type)));
}

export function throwOnAbort(signal: AbortSignal) {
  return fromEvent(signal, "abort").pipe(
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
