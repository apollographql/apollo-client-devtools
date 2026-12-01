import { filter, fromEvent, map } from "rxjs";
import { bind, wrapMessagePort } from "../messagePort";

const SOURCE = "apollo-client-devtools-channel";

interface ConnectClientMessage {
  source: typeof SOURCE;
  type: "connectClient";
  clientId: string;
}

interface ConnectTabMessage {
  source: typeof SOURCE;
  type: "connectTab";
}

type ConnectMessage = ConnectClientMessage | ConnectTabMessage;

function isConnectMessage<MessageType extends ConnectMessage["type"]>(
  event: Event,
  type: MessageType
): event is MessageEvent<Extract<ConnectMessage, { type: MessageType }>> {
  return (
    "data" in event &&
    event.data != null &&
    typeof event.data === "object" &&
    "source" in event.data &&
    event.data.source === SOURCE &&
    "type" in event.data &&
    event.data.type === type
  );
}

const NativeMessageChannel = MessageChannel;
const getPort1 = Object.getOwnPropertyDescriptor(
  MessageChannel.prototype,
  "port1"
)!.get!;
const getPort2 = Object.getOwnPropertyDescriptor(
  MessageChannel.prototype,
  "port2"
)!.get!;

function createMessageChannel() {
  const channel = new NativeMessageChannel();

  return {
    port1: bind(getPort1, channel)() as MessagePort,
    port2: bind(getPort2, channel)() as MessagePort,
  };
}

// Both manifests inject tab.js before hook.js at document_start, so the tab's
// listener is installed synchronously before the hook sends its message.
export function createTabMessagePort(window: Window): MessagePort {
  const { port1, port2 } = createMessageChannel();
  window.postMessage(
    { source: SOURCE, type: "connectTab" } satisfies ConnectTabMessage,
    "*",
    [port2]
  );
  return port1;
}

export function connectTabMessagePort(window: Window) {
  return new Promise<MessagePort>((resolve) => {
    function handleMessage(event: MessageEvent) {
      if (
        event.isTrusted &&
        event.source === window &&
        isConnectMessage(event, "connectTab") &&
        event.ports.length === 1
      ) {
        event.stopImmediatePropagation();
        window.removeEventListener("message", handleMessage, { capture: true });
        resolve(event.ports[0]);
      }
    }

    window.addEventListener("message", handleMessage, { capture: true });
  });
}

export function createClientMessagePort(port: MessagePort, clientId: string) {
  const { port1, port2 } = createMessageChannel();
  wrapMessagePort(port).postMessage(
    {
      source: SOURCE,
      type: "connectClient",
      clientId,
    } satisfies ConnectClientMessage,
    [port2]
  );
  return port1;
}

export function connectClientMessagePort(port: MessagePort) {
  return fromEvent(port, "message").pipe(
    filter((event) => isConnectMessage(event, "connectClient")),
    map((event) => [event.ports[0], event.data.clientId] as const)
  );
}
