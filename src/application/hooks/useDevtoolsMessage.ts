import { useEffect, useEffectEvent } from "react";
import type { DevtoolsMessage, MessageType } from "@/extension/messages";
import { panelMessageAdapter } from "@/extension/devtools/panelTransport";
import { filterMessageType } from "@/extension/operators";

export function useDevtoolsMessage<Type extends MessageType>(
  type: Type,
  callback: Extract<DevtoolsMessage, { type: Type }> extends infer Message
    ? (message: Message) => void
    : never
) {
  const stableCallback = useEffectEvent(callback);

  useEffect(() => {
    const subscription = panelMessageAdapter.messages$
      .pipe(filterMessageType(type))
      .subscribe((message: unknown) => {
        stableCallback(message);
      });

    return () => subscription.unsubscribe();
  }, [type]);
}
