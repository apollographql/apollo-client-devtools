export interface SerializedErrorLike {
  name?: string;
  message: string;
  stack?: string;
}

export function getAbortError(signal: AbortSignal) {
  const { reason } = signal;

  return reason instanceof DOMException
    ? reason
    : new DOMException(reason, "AbortError");
}
