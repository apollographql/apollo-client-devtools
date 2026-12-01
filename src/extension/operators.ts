import type { Observable } from "rxjs";
import { filter, fromEvent, map } from "rxjs";
import type { ApolloClientDevtoolsMessage, MessageType } from "./messages";
import { isMessageType } from "./messages";
import { getAbortError } from "./errors";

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
