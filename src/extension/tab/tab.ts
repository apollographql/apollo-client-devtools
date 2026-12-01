// This script is injected into each tab.
import browser from "webextension-polyfill";
import {
  createMessageBridge,
  createMessagePortMessageAdapter,
  createPortMessageAdapter,
} from "../messageAdapters";
import {
  connectClientMessagePort,
  connectTabMessagePort,
} from "./controlChannel";

connectTabMessagePort(window).then((port) => {
  createMessageBridge(
    createPortMessageAdapter(() => browser.runtime.connect({ name: "tab" })),
    createMessagePortMessageAdapter(port)
  );

  connectClientMessagePort(port).subscribe(([clientPort, clientId]) => {
    const portAdapter = createPortMessageAdapter(() =>
      browser.runtime.connect({ name: `client:${clientId}` })
    );
    const messagePortAdapter = createMessagePortMessageAdapter(clientPort);

    messagePortAdapter.disconnected$.subscribe(() => portAdapter.disconnect());
    createMessageBridge(portAdapter, messagePortAdapter);
  });
});
