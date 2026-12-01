import type { MessageTarget } from "./messages";
import { MessageType } from "./messages";
import type { MessageAdapter } from "./messageAdapters";
import type { ApolloClientInfo } from "../types";
import type { DevToolsMachineEvents } from "../application/machines/devtoolsMachine";
import { takeUntil } from "rxjs";
import { filterMessageType, fromAbortSignal } from "./operators";

export type ActorMessage =
  | { type: "registerClient"; payload: ApolloClientInfo }
  | { type: "pageNavigated" }
  | { type: "panelHidden" }
  | { type: "panelShown" }
  | { type: "devtoolsDisconnected" }
  | {
      type: "vscode:openExternal";
      uri: string;
    }
  | {
      type: "vscode:executeCommand";
      command: string;
      arguments?: unknown[];
    }
  | Extract<
      DevToolsMachineEvents,
      { type: "initializePanel" | "port.changed" }
    >;

export interface ActorDevtoolsMessage {
  type: MessageType.Actor;
  target?: MessageTarget | undefined;
  message: ActorMessage;
}

export interface Actor {
  on: <TName extends ActorMessage["type"]>(
    name: TName,
    callback: Extract<ActorMessage, { type: TName }> extends infer Message
      ? (message: Message) => void
      : never,
    options?: OptionsWithAbortSignal
  ) => () => void;
  send: (message: ActorMessage, target?: MessageTarget) => void;
}

export function createActor(adapter: MessageAdapter): Actor {
  const on: Actor["on"] = (name, callback, options = {}) => {
    const subscription = adapter.messages$
      .pipe(
        filterMessageType(MessageType.Actor),
        takeUntil(fromAbortSignal(options.signal))
      )
      .subscribe(({ message }) => {
        if (message.type === name) {
          callback(message);
        }
      });

    return () => subscription.unsubscribe();
  };

  return {
    on,
    send: (message, target) => {
      adapter.postMessage({ type: MessageType.Actor, message, target });
    },
  };
}

export interface OptionsWithAbortSignal {
  signal?: AbortSignal;
}
