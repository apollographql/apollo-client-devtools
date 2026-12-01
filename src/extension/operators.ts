import type { Observable } from "rxjs";
import { filter } from "rxjs";
import type { ApolloClientDevtoolsMessage, MessageType } from "./messages";
import { isMessageType } from "./messages";

export function ofMessageType<TMessageType extends MessageType>(
  type: TMessageType
) {
  return (observable: Observable<ApolloClientDevtoolsMessage>) =>
    observable.pipe(filter((message) => isMessageType(message, type)));
}
