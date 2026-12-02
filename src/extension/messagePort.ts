// Captured at module load, before page scripts can patch them.
export const bind = Function.prototype.call.bind(Function.prototype.bind) as <
  T,
>(
  fn: T,
  thisArg: unknown
) => T;

const { postMessage, start, close, addEventListener, removeEventListener } =
  MessagePort.prototype;

export type MessagePortLike = Pick<
  MessagePort,
  "postMessage" | "start" | "close" | "addEventListener" | "removeEventListener"
>;

// Executes the message port APIs using the bound functions on so that a page
// script can't patch these methods.
export function wrapMessagePort(port: MessagePort): MessagePortLike {
  return {
    postMessage: bind(postMessage, port),
    start: bind(start, port),
    close: bind(close, port),
    addEventListener: bind(addEventListener, port),
    removeEventListener: bind(removeEventListener, port),
  };
}
