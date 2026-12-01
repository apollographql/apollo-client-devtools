import { useSelector } from "@xstate/react";
import { useDevToolsSelector } from "../../machines/devtoolsMachine";
import { Spinner } from "../Spinner";
import { ClientNotFound } from "./ClientNotFound";

export function NoClientEmptyState() {
  const reconnectActor = useDevToolsSelector(
    (state) => state.children.reconnect
  );
  const reconnectState = useSelector(reconnectActor, (state) =>
    state?.status === "active" ? state.value : undefined
  );

  if (reconnectState === "waiting") {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        <Spinner size="lg" />
        <p className="text-secondary dark:text-secondary-dark">
          Looking for an Apollo Client instance...
        </p>
      </div>
    );
  }

  if (reconnectState === "notFound") {
    return (
      <div className="flex-1 overflow-auto">
        <ClientNotFound />
      </div>
    );
  }

  return <div className="flex-1" />;
}
