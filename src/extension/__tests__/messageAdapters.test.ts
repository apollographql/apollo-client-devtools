import { config } from "rxjs";
import { createId } from "@/utils/createId";
import { createTestSource } from "@/testUtils/createTestSource";
import { MessageAdapter } from "../messageAdapters";
import { MessageType } from "../messages";

const originalReportError = globalThis.reportError;

afterEach(() => {
  globalThis.reportError = originalReportError;
  config.onUnhandledError = null;
  jest.restoreAllMocks();
});

test("sends messages to the source in devtools message format", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  adapter.postMessage({
    type: MessageType.Actor,
    message: { type: "vscode:openExternal", uri: "1" },
  });

  expect(source.postMessage).toHaveBeenCalledTimes(1);
  expect(source.postMessage).toHaveBeenCalledWith({
    id: expect.any(String),
    source: "apollo-client-devtools",
    type: MessageType.Actor,
    message: { type: "vscode:openExternal", uri: "1" },
  });
});

test("generates a unique id for each sent message", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  adapter.postMessage({
    type: MessageType.Actor,
    message: { type: "vscode:openExternal", uri: "1" },
  });
  adapter.postMessage({
    type: MessageType.Actor,
    message: { type: "vscode:openExternal", uri: "1" },
  });

  const [message1, message2] = source.mocks.messages;

  expect(message1.id).not.toBe(message2.id);
});

test("preserves the id when one is provided", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  adapter.postMessage({
    type: MessageType.RPCRequest,
    id: "abc",
    name: "getClient",
    params: [],
  });

  expect(source.postMessage).toHaveBeenCalledWith({
    id: "abc",
    source: "apollo-client-devtools",
    type: MessageType.RPCRequest,
    name: "getClient",
    params: [],
  });
});

test("sends the message as-is when not using jsonSerialize", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);
  const url = new URL("https://example.com");

  adapter.postMessage({
    type: MessageType.RPCRequest,
    id: "abc",
    name: "getClient",
    params: [url],
  });

  const [[message]] = source.postMessage.mock.calls;

  expect(message.params[0]).toBe(url);
});

test("JSON serializes the message when using jsonSerialize", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter({ ...source, jsonSerialize: true });

  adapter.postMessage({
    type: MessageType.RPCRequest,
    id: "abc",
    name: "getClient",
    params: [new URL("https://example.com"), undefined],
  });

  expect(source.postMessage).toHaveBeenCalledWith({
    id: "abc",
    source: "apollo-client-devtools",
    type: MessageType.RPCRequest,
    name: "getClient",
    params: ["https://example.com/", null],
  });
});

test("calls listener with devtools messages", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  adapter.addListener(handleMessage);

  source.simulateActorMessage({ type: "initializePanel", initialContext: {} });

  expect(handleMessage).toHaveBeenCalledTimes(1);
  expect(handleMessage).toHaveBeenCalledWith({
    id: expect.any(String),
    source: "apollo-client-devtools",
    type: MessageType.Actor,
    message: { type: "initializePanel", initialContext: {} },
  });
});

test("calls all listeners for the same message", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  const handleMessage2 = jest.fn();
  const handleMessage3 = jest.fn();

  adapter.addListener(handleMessage);
  adapter.addListener(handleMessage2);
  adapter.addListener(handleMessage3);

  source.simulateActorMessage({ type: "initializePanel", initialContext: {} });

  expect(handleMessage).toHaveBeenCalledTimes(1);
  expect(handleMessage2).toHaveBeenCalledTimes(1);
  expect(handleMessage3).toHaveBeenCalledTimes(1);
});

test.each([
  ["plain objects", { type: "initializePanel" }],
  ["objects from other sources", { source: "other", type: MessageType.Actor }],
  ["null", null],
  ["undefined", undefined],
  ["strings", "apollo-client-devtools"],
  ["numbers", 1],
])("ignores %s", (_, message) => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  adapter.addListener(handleMessage);

  source.simulatePlainMessage(message);

  expect(handleMessage).not.toHaveBeenCalled();
});

test("does not add listener to source until first adapter listener", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  expect(source.addListener).not.toHaveBeenCalled();

  adapter.postMessage({
    type: MessageType.Actor,
    message: { type: "vscode:openExternal", uri: "1" },
  });
  expect(source.addListener).not.toHaveBeenCalled();

  adapter.addListener(() => {});
  expect(source.addListener).toHaveBeenCalledTimes(1);
});

test("adds a single listener to source regardless of adapter listeners", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  adapter.addListener(() => {});
  adapter.addListener(() => {});
  adapter.addListener(() => {});

  expect(source.addListener).toHaveBeenCalledTimes(1);
});

test("can unsubscribe by calling the returned function", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  const handleMessage2 = jest.fn();
  const unsubscribe = adapter.addListener(handleMessage);
  adapter.addListener(handleMessage2);

  source.simulateActorMessage({ type: "initializePanel", initialContext: {} });

  expect(handleMessage).toHaveBeenCalledTimes(1);
  expect(handleMessage2).toHaveBeenCalledTimes(1);

  handleMessage.mockClear();
  handleMessage2.mockClear();
  unsubscribe();

  source.simulateActorMessage({ type: "initializePanel", initialContext: {} });

  expect(handleMessage).not.toHaveBeenCalled();
  expect(handleMessage2).toHaveBeenCalledTimes(1);
});

test("removes listener on source when unsubscribing last adapter listener", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const unsubscribe1 = adapter.addListener(() => {});
  const unsubscribe2 = adapter.addListener(() => {});

  unsubscribe1();

  expect(source.mocks.removeListener).not.toHaveBeenCalled();

  unsubscribe2();

  expect(source.mocks.removeListener).toHaveBeenCalledTimes(1);
});

test("removes listener on source regardless of unsubscribe order", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const unsubscribe1 = adapter.addListener(() => {});
  const unsubscribe2 = adapter.addListener(() => {});
  const unsubscribe3 = adapter.addListener(() => {});

  unsubscribe2();
  unsubscribe1();

  expect(source.mocks.removeListener).not.toHaveBeenCalled();

  unsubscribe3();

  expect(source.mocks.removeListener).toHaveBeenCalledTimes(1);
});

test("re-adds listener on source when subscribing after disconnecting", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  const unsubscribe = adapter.addListener(handleMessage);

  expect(source.addListener).toHaveBeenCalledTimes(1);

  unsubscribe();
  expect(source.mocks.removeListener).toHaveBeenCalledTimes(1);

  source.addListener.mockClear();

  adapter.addListener(handleMessage);
  expect(source.addListener).toHaveBeenCalledTimes(1);

  source.simulateActorMessage({ type: "initializePanel", initialContext: {} });

  expect(handleMessage).toHaveBeenCalledTimes(1);
});

test("only removes listener on source once when unsubscribing multiple times", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const unsubscribe = adapter.addListener(() => {});

  unsubscribe();
  unsubscribe();

  expect(source.mocks.removeListener).toHaveBeenCalledTimes(1);
});

test("on: calls listener with messages matching the given type", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  adapter.on(MessageType.Actor, handleMessage);

  source.simulateActorMessage({ type: "vscode:openExternal", uri: "1" });

  expect(handleMessage).toHaveBeenCalledTimes(1);
  expect(handleMessage).toHaveBeenCalledWith({
    id: expect.any(String),
    source: "apollo-client-devtools",
    type: MessageType.Actor,
    message: { type: "vscode:openExternal", uri: "1" },
  });
});

test("on: ignores messages that don't match the given type", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  adapter.on(MessageType.Actor, handleMessage);

  source.simulateRPCResponse({
    sourceId: "abc",
    result: null,
  });
  source.simulateRPCStreamChunk("abc", { value: true });
  source.simulateDevtoolsMessage({
    type: MessageType.RPCRequest,
    id: createId(),
    name: "getClient",
    params: ["1"],
  });

  expect(handleMessage).not.toHaveBeenCalled();
});

test("on: ignores messages that don't originate from devtools", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  adapter.on(MessageType.Actor, handleMessage);

  source.simulatePlainMessage({
    type: MessageType.Actor,
    message: { type: "vscode:openExternal", uri: "1" },
  });

  expect(handleMessage).not.toHaveBeenCalled();
});

test("on: routes messages to listeners for each type", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleActor = jest.fn();
  const handleResponse = jest.fn();
  adapter.on(MessageType.Actor, handleActor);
  adapter.on(MessageType.RPCResponse, handleResponse);

  source.simulateActorMessage({ type: "vscode:openExternal", uri: "1" });

  expect(handleActor).toHaveBeenCalledTimes(1);
  expect(handleResponse).not.toHaveBeenCalled();

  handleActor.mockClear();

  source.simulateRPCResponse({ sourceId: "abc", result: 1 });

  expect(handleActor).not.toHaveBeenCalled();
  expect(handleResponse).toHaveBeenCalledTimes(1);
  expect(handleResponse).toHaveBeenCalledWith({
    id: expect.any(String),
    source: "apollo-client-devtools",
    type: MessageType.RPCResponse,
    sourceId: "abc",
    result: 1,
  });
});

test("on: calls all listeners for the same type", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  const handleMessage2 = jest.fn();
  adapter.on(MessageType.Actor, handleMessage);
  adapter.on(MessageType.Actor, handleMessage2);

  source.simulateActorMessage({ type: "vscode:openExternal", uri: "1" });

  expect(handleMessage).toHaveBeenCalledTimes(1);
  expect(handleMessage2).toHaveBeenCalledTimes(1);
});

test("on: calls both typed and untyped listeners for the same message", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleTyped = jest.fn();
  const handleAll = jest.fn();
  adapter.on(MessageType.Actor, handleTyped);
  adapter.addListener(handleAll);

  source.simulateActorMessage({ type: "vscode:openExternal", uri: "1" });

  expect(handleTyped).toHaveBeenCalledTimes(1);
  expect(handleAll).toHaveBeenCalledTimes(1);
});

test("on: adds a single listener to source regardless of typed listeners", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  expect(source.addListener).not.toHaveBeenCalled();

  adapter.on(MessageType.Actor, () => {});
  adapter.on(MessageType.RPCResponse, () => {});
  adapter.on(MessageType.RPCStreamChunk, () => {});
  adapter.addListener(() => {});

  expect(source.addListener).toHaveBeenCalledTimes(1);
});

test("on: can unsubscribe by calling the returned function", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  const handleMessage2 = jest.fn();
  const unsubscribe = adapter.on(MessageType.Actor, handleMessage);
  adapter.on(MessageType.Actor, handleMessage2);

  unsubscribe();

  source.simulateActorMessage({ type: "vscode:openExternal", uri: "1" });

  expect(handleMessage).not.toHaveBeenCalled();
  expect(handleMessage2).toHaveBeenCalledTimes(1);
});

test("on: treats each call as a separate subscription for the same listener", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  const unsubscribe = adapter.on(MessageType.Actor, handleMessage);
  adapter.on(MessageType.Actor, handleMessage);

  source.simulateActorMessage({ type: "vscode:openExternal", uri: "1" });

  expect(handleMessage).toHaveBeenCalledTimes(2);

  handleMessage.mockClear();
  unsubscribe();

  source.simulateActorMessage({ type: "vscode:openExternal", uri: "1" });

  expect(handleMessage).toHaveBeenCalledTimes(1);
});

test("on: removes listener on source when unsubscribing last listener", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const unsubscribe1 = adapter.on(MessageType.Actor, () => {});
  const unsubscribe2 = adapter.on(MessageType.RPCResponse, () => {});
  const unsubscribe3 = adapter.addListener(() => {});

  unsubscribe1();
  unsubscribe3();

  expect(source.mocks.removeListener).not.toHaveBeenCalled();

  unsubscribe2();

  expect(source.mocks.removeListener).toHaveBeenCalledTimes(1);
});

test("on: re-adds listener on source when subscribing after disconnecting", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  const unsubscribe = adapter.on(MessageType.Actor, handleMessage);

  unsubscribe();
  expect(source.mocks.removeListener).toHaveBeenCalledTimes(1);

  source.addListener.mockClear();

  adapter.on(MessageType.Actor, handleMessage);
  expect(source.addListener).toHaveBeenCalledTimes(1);

  source.simulateActorMessage({ type: "vscode:openExternal", uri: "1" });

  expect(handleMessage).toHaveBeenCalledTimes(1);
});

test("on: only removes listener on source once when unsubscribing multiple times", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const unsubscribe = adapter.on(MessageType.Actor, () => {});

  unsubscribe();
  unsubscribe();

  expect(source.mocks.removeListener).toHaveBeenCalledTimes(1);
});

test("continues calling remaining listeners when a listener throws", () => {
  globalThis.reportError = jest.fn();
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  adapter.addListener(() => {
    throw new Error("Oops");
  });
  adapter.addListener(handleMessage);

  source.simulateActorMessage({ type: "vscode:openExternal", uri: "1" });

  expect(handleMessage).toHaveBeenCalledTimes(1);
});

test("continues calling remaining listeners registered with on when a listener throws", () => {
  globalThis.reportError = jest.fn();
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  adapter.on(MessageType.Actor, () => {
    throw new Error("Oops");
  });
  adapter.on(MessageType.Actor, handleMessage);

  source.simulateActorMessage({ type: "vscode:openExternal", uri: "1" });

  expect(handleMessage).toHaveBeenCalledTimes(1);
});

test("reports errors thrown by listeners with reportError", () => {
  const reportError = jest.fn();
  globalThis.reportError = reportError;
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const error = new Error("Oops");
  adapter.addListener(() => {
    throw error;
  });

  source.simulateActorMessage({ type: "vscode:openExternal", uri: "1" });

  expect(reportError).toHaveBeenCalledTimes(1);
  expect(reportError).toHaveBeenCalledWith(error);
});

test("rethrows errors thrown by listeners in a microtask when reportError is unavailable", () => {
  // @ts-expect-error simulating environments without reportError (Node)
  globalThis.reportError = undefined;
  const queueMicrotask = jest
    .spyOn(globalThis, "queueMicrotask")
    .mockImplementation(() => {});
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const error = new Error("Oops");
  adapter.addListener(() => {
    throw error;
  });

  source.simulateActorMessage({ type: "vscode:openExternal", uri: "1" });

  expect(queueMicrotask).toHaveBeenCalledTimes(1);

  const [[callback]] = queueMicrotask.mock.calls;

  expect(callback).toThrow(error);
});

test("connect: calls source connect with the adapter on creation", () => {
  const source = createTestSource();
  const connect = jest.fn();
  const adapter = new MessageAdapter({ ...source, connect });

  expect(connect).toHaveBeenCalledTimes(1);
  expect(connect).toHaveBeenCalledWith(expect.any(Function));
  expect(connect.mock.contexts[0]).toBe(adapter);
});

test("connect: reconnect resubscribes the listener on source", () => {
  const source = createTestSource();
  let reconnect!: () => void;
  const adapter = new MessageAdapter({
    ...source,
    connect: (fn) => {
      reconnect = fn;
    },
  });

  const handleMessage = jest.fn();
  adapter.addListener(handleMessage);

  expect(source.addListener).toHaveBeenCalledTimes(1);

  reconnect();

  expect(source.mocks.removeListener).toHaveBeenCalledTimes(1);
  expect(source.addListener).toHaveBeenCalledTimes(2);

  source.simulateActorMessage({ type: "initializePanel", initialContext: {} });

  expect(handleMessage).toHaveBeenCalledTimes(1);
});

test("connect: reconnect does not subscribe on source without listeners", () => {
  const source = createTestSource();
  let reconnect!: () => void;
  const adapter = new MessageAdapter({
    ...source,
    connect: (fn) => {
      reconnect = fn;
    },
  });

  reconnect();

  expect(source.addListener).not.toHaveBeenCalled();

  const unsubscribe = adapter.addListener(() => {});
  unsubscribe();
  source.addListener.mockClear();

  reconnect();

  expect(source.addListener).not.toHaveBeenCalled();
});

test("connect: reconnect does nothing after disconnect", () => {
  const source = createTestSource();
  let reconnect!: () => void;
  const adapter = new MessageAdapter({
    ...source,
    connect: (fn) => {
      reconnect = fn;
    },
  });

  adapter.addListener(() => {});
  adapter.disconnect();
  source.addListener.mockClear();

  reconnect();

  expect(source.addListener).not.toHaveBeenCalled();
});

test("connect: source can disconnect the adapter", () => {
  const source = createTestSource();
  let disconnectFromSource!: () => void;
  const adapter = new MessageAdapter({
    ...source,
    connect() {
      disconnectFromSource = () => this.disconnect();
    },
  });

  const handleDisconnect = jest.fn();
  adapter.onDisconnect(handleDisconnect);

  disconnectFromSource();

  expect(adapter.closed).toBe(true);
  expect(handleDisconnect).toHaveBeenCalledTimes(1);
});

test("disconnect: calls source disconnect with the adapter", () => {
  const source = createTestSource();
  const disconnect = jest.fn();
  const adapter = new MessageAdapter({ ...source, disconnect });

  adapter.disconnect();

  expect(disconnect).toHaveBeenCalledTimes(1);
  expect(disconnect.mock.contexts[0]).toBe(adapter);
});

test("disconnect: marks the adapter as closed", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  expect(adapter.closed).toBe(false);

  adapter.disconnect();

  expect(adapter.closed).toBe(true);
});

test("disconnect: allows source disconnect to post messages", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter({
    ...source,
    disconnect() {
      this.postMessage({ type: MessageType.CloseMessagePort });
    },
  });

  adapter.disconnect();

  expect(source.postMessage).toHaveBeenCalledTimes(1);
  expect(source.postMessage).toHaveBeenCalledWith({
    id: expect.any(String),
    source: "apollo-client-devtools",
    type: MessageType.CloseMessagePort,
  });
});

test("disconnect: removes listener on source", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  adapter.addListener(handleMessage);
  adapter.disconnect();

  expect(source.mocks.removeListener).toHaveBeenCalledTimes(1);

  source.simulateActorMessage({ type: "initializePanel", initialContext: {} });

  expect(handleMessage).not.toHaveBeenCalled();
});

test("disconnect: calls disconnect listeners", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleDisconnect1 = jest.fn();
  const handleDisconnect2 = jest.fn();
  adapter.onDisconnect(handleDisconnect1);
  adapter.onDisconnect(handleDisconnect2);

  adapter.disconnect();

  expect(handleDisconnect1).toHaveBeenCalledTimes(1);
  expect(handleDisconnect2).toHaveBeenCalledTimes(1);
});

test("disconnect: does nothing when called multiple times", () => {
  const source = createTestSource();
  const disconnect = jest.fn();
  const adapter = new MessageAdapter({ ...source, disconnect });

  const handleDisconnect = jest.fn();
  adapter.onDisconnect(handleDisconnect);

  adapter.disconnect();
  adapter.disconnect();

  expect(disconnect).toHaveBeenCalledTimes(1);
  expect(handleDisconnect).toHaveBeenCalledTimes(1);
});

test("disconnect: does not post messages after disconnect", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  adapter.disconnect();
  adapter.postMessage({
    type: MessageType.Actor,
    message: { type: "vscode:openExternal", uri: "1" },
  });

  expect(source.postMessage).not.toHaveBeenCalled();
});

test("disconnect: does not add listener on source after disconnect", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  adapter.disconnect();

  const handleMessage = jest.fn();
  adapter.addListener(handleMessage);
  adapter.on(MessageType.Actor, handleMessage);

  expect(source.addListener).not.toHaveBeenCalled();
});

test("onDisconnect: can unsubscribe by calling the returned function", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleDisconnect = jest.fn();
  const unsubscribe = adapter.onDisconnect(handleDisconnect);

  unsubscribe();
  adapter.disconnect();

  expect(handleDisconnect).not.toHaveBeenCalled();
});

test("onDisconnect: does not call listeners added after disconnect", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  adapter.disconnect();

  const handleDisconnect = jest.fn();
  adapter.onDisconnect(handleDisconnect);
  adapter.disconnect();

  expect(handleDisconnect).not.toHaveBeenCalled();
});

test("messages$: emits devtools messages", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  adapter.messages$.subscribe(handleMessage);

  source.simulateActorMessage({ type: "initializePanel", initialContext: {} });

  expect(handleMessage).toHaveBeenCalledTimes(1);
  expect(handleMessage).toHaveBeenCalledWith({
    id: expect.any(String),
    source: "apollo-client-devtools",
    type: MessageType.Actor,
    message: { type: "initializePanel", initialContext: {} },
  });
});

test("messages$: emits to all subscribers for the same message", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  const handleMessage2 = jest.fn();
  const handleMessage3 = jest.fn();

  adapter.messages$.subscribe(handleMessage);
  adapter.messages$.subscribe(handleMessage2);
  adapter.messages$.subscribe(handleMessage3);

  source.simulateActorMessage({ type: "initializePanel", initialContext: {} });

  expect(handleMessage).toHaveBeenCalledTimes(1);
  expect(handleMessage2).toHaveBeenCalledTimes(1);
  expect(handleMessage3).toHaveBeenCalledTimes(1);
});

test.each([
  ["plain objects", { type: "initializePanel" }],
  ["objects from other sources", { source: "other", type: MessageType.Actor }],
  ["null", null],
  ["undefined", undefined],
  ["strings", "apollo-client-devtools"],
  ["numbers", 1],
])("messages$: ignores %s", (_, message) => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  adapter.messages$.subscribe(handleMessage);

  source.simulatePlainMessage(message);

  expect(handleMessage).not.toHaveBeenCalled();
});

test("messages$: does not add listener to source until first subscriber", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  void adapter.messages$;

  expect(source.addListener).not.toHaveBeenCalled();

  adapter.messages$.subscribe(() => {});

  expect(source.addListener).toHaveBeenCalledTimes(1);
});

test("messages$: adds a single listener to source regardless of subscribers", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  adapter.messages$.subscribe(() => {});
  adapter.messages$.subscribe(() => {});
  adapter.messages$.subscribe(() => {});

  expect(source.addListener).toHaveBeenCalledTimes(1);
});

test("messages$: stops emitting to a subscriber after it unsubscribes", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  const handleMessage2 = jest.fn();
  const subscription = adapter.messages$.subscribe(handleMessage);
  adapter.messages$.subscribe(handleMessage2);

  source.simulateActorMessage({ type: "initializePanel", initialContext: {} });

  expect(handleMessage).toHaveBeenCalledTimes(1);
  expect(handleMessage2).toHaveBeenCalledTimes(1);

  handleMessage.mockClear();
  handleMessage2.mockClear();
  subscription.unsubscribe();

  source.simulateActorMessage({ type: "initializePanel", initialContext: {} });

  expect(handleMessage).not.toHaveBeenCalled();
  expect(handleMessage2).toHaveBeenCalledTimes(1);
});

test("messages$: removes listener on source when the last subscriber unsubscribes", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const subscription1 = adapter.messages$.subscribe(() => {});
  const subscription2 = adapter.messages$.subscribe(() => {});

  subscription1.unsubscribe();

  expect(source.mocks.removeListener).not.toHaveBeenCalled();

  subscription2.unsubscribe();

  expect(source.mocks.removeListener).toHaveBeenCalledTimes(1);
});

test("messages$: removes listener on source regardless of unsubscribe order", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const subscription1 = adapter.messages$.subscribe(() => {});
  const subscription2 = adapter.messages$.subscribe(() => {});
  const subscription3 = adapter.messages$.subscribe(() => {});

  subscription2.unsubscribe();
  subscription1.unsubscribe();

  expect(source.mocks.removeListener).not.toHaveBeenCalled();

  subscription3.unsubscribe();

  expect(source.mocks.removeListener).toHaveBeenCalledTimes(1);
});

test("messages$: re-adds listener on source when subscribing after all subscribers unsubscribe", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  const subscription = adapter.messages$.subscribe(handleMessage);

  expect(source.addListener).toHaveBeenCalledTimes(1);

  subscription.unsubscribe();
  expect(source.mocks.removeListener).toHaveBeenCalledTimes(1);

  source.addListener.mockClear();

  adapter.messages$.subscribe(handleMessage);
  expect(source.addListener).toHaveBeenCalledTimes(1);

  source.simulateActorMessage({ type: "initializePanel", initialContext: {} });

  expect(handleMessage).toHaveBeenCalledTimes(1);
});

test("messages$: only removes listener on source once when unsubscribing multiple times", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const subscription = adapter.messages$.subscribe(() => {});

  subscription.unsubscribe();
  subscription.unsubscribe();

  expect(source.mocks.removeListener).toHaveBeenCalledTimes(1);
});

test("messages$: continues emitting to remaining subscribers when a subscriber throws", async () => {
  const onUnhandledError = jest.fn();
  config.onUnhandledError = onUnhandledError;
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const error = new Error("Oops");
  const handleMessage = jest.fn();
  adapter.messages$.subscribe(() => {
    throw error;
  });
  adapter.messages$.subscribe(handleMessage);

  source.simulateActorMessage({ type: "vscode:openExternal", uri: "1" });

  expect(handleMessage).toHaveBeenCalledTimes(1);

  // RxJS reports unhandled errors in a setTimeout
  await new Promise((resolve) => setTimeout(resolve, 0));

  expect(onUnhandledError).toHaveBeenCalledWith(error);
});

test("messages$: reconnect resubscribes the listener on source", () => {
  const source = createTestSource();
  let reconnect!: () => void;
  const adapter = new MessageAdapter({
    ...source,
    connect: (fn) => {
      reconnect = fn;
    },
  });

  const handleMessage = jest.fn();
  adapter.messages$.subscribe(handleMessage);

  expect(source.addListener).toHaveBeenCalledTimes(1);

  reconnect();

  expect(source.mocks.removeListener).toHaveBeenCalledTimes(1);
  expect(source.addListener).toHaveBeenCalledTimes(2);

  source.simulateActorMessage({ type: "initializePanel", initialContext: {} });

  expect(handleMessage).toHaveBeenCalledTimes(1);
});

test("messages$: reconnect does not complete subscribers", () => {
  const source = createTestSource();
  let reconnect!: () => void;
  const adapter = new MessageAdapter({
    ...source,
    connect: (fn) => {
      reconnect = fn;
    },
  });

  const complete = jest.fn();
  adapter.messages$.subscribe({ complete });

  reconnect();

  expect(complete).not.toHaveBeenCalled();
});

test("messages$: reconnect does not subscribe on source without subscribers", () => {
  const source = createTestSource();
  let reconnect!: () => void;
  const adapter = new MessageAdapter({
    ...source,
    connect: (fn) => {
      reconnect = fn;
    },
  });

  reconnect();

  expect(source.addListener).not.toHaveBeenCalled();

  adapter.messages$.subscribe(() => {}).unsubscribe();
  source.addListener.mockClear();

  reconnect();

  expect(source.addListener).not.toHaveBeenCalled();
});

test("messages$: reconnect does nothing after disconnect", () => {
  const source = createTestSource();
  let reconnect!: () => void;
  const adapter = new MessageAdapter({
    ...source,
    connect: (fn) => {
      reconnect = fn;
    },
  });

  adapter.messages$.subscribe(() => {});
  adapter.disconnect();
  source.addListener.mockClear();

  reconnect();

  expect(source.addListener).not.toHaveBeenCalled();
});

test("messages$: completes subscribers on disconnect", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const complete = jest.fn();
  const complete2 = jest.fn();
  adapter.messages$.subscribe({ complete });
  adapter.messages$.subscribe({ complete: complete2 });

  adapter.disconnect();

  expect(complete).toHaveBeenCalledTimes(1);
  expect(complete2).toHaveBeenCalledTimes(1);
});

test("messages$: completes subscribers when the source disconnects the adapter", () => {
  const source = createTestSource();
  let disconnectFromSource!: () => void;
  const adapter = new MessageAdapter({
    ...source,
    connect() {
      disconnectFromSource = () => this.disconnect();
    },
  });

  const complete = jest.fn();
  adapter.messages$.subscribe({ complete });

  disconnectFromSource();

  expect(complete).toHaveBeenCalledTimes(1);
});

test("messages$: removes listener on source on disconnect", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleMessage = jest.fn();
  adapter.messages$.subscribe(handleMessage);
  adapter.disconnect();

  expect(source.mocks.removeListener).toHaveBeenCalledTimes(1);

  source.simulateActorMessage({ type: "initializePanel", initialContext: {} });

  expect(handleMessage).not.toHaveBeenCalled();
});

test("messages$: completes immediately without adding listener on source when subscribing after disconnect", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  adapter.disconnect();

  const next = jest.fn();
  const complete = jest.fn();
  adapter.messages$.subscribe({ next, complete });

  expect(source.addListener).not.toHaveBeenCalled();
  expect(next).not.toHaveBeenCalled();
  expect(complete).toHaveBeenCalledTimes(1);
});

test("disconnected$: emits when the adapter disconnects", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleDisconnect = jest.fn();
  adapter.disconnected$.subscribe(handleDisconnect);

  expect(handleDisconnect).not.toHaveBeenCalled();

  adapter.disconnect();

  expect(handleDisconnect).toHaveBeenCalledTimes(1);
});

test("disconnected$: emits when the source disconnects the adapter", () => {
  const source = createTestSource();
  let disconnectFromSource!: () => void;
  const adapter = new MessageAdapter({
    ...source,
    connect() {
      disconnectFromSource = () => this.disconnect();
    },
  });

  const handleDisconnect = jest.fn();
  adapter.disconnected$.subscribe(handleDisconnect);

  disconnectFromSource();

  expect(handleDisconnect).toHaveBeenCalledTimes(1);
});

test("disconnected$: emits immediately when subscribing after disconnect", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  adapter.disconnect();

  const handleDisconnect = jest.fn();
  adapter.disconnected$.subscribe(handleDisconnect);

  expect(handleDisconnect).toHaveBeenCalledTimes(1);
});

test("disconnected$: emits once when disconnecting multiple times", () => {
  const source = createTestSource();
  const adapter = new MessageAdapter(source);

  const handleDisconnect = jest.fn();
  adapter.disconnected$.subscribe(handleDisconnect);

  adapter.disconnect();
  adapter.disconnect();

  expect(handleDisconnect).toHaveBeenCalledTimes(1);
});
