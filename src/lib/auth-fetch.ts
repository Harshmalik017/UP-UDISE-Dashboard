const AUTH_REQUEST_TIMEOUT_MS = 10_000;

export const authFetch: typeof fetch = (input, init) => {
  const existingSignal =
    init?.signal ?? (input instanceof Request ? input.signal : undefined);
  const timeoutSignal = AbortSignal.timeout(AUTH_REQUEST_TIMEOUT_MS);
  return fetch(input, {
    ...init,
    signal: existingSignal
      ? AbortSignal.any([existingSignal, timeoutSignal])
      : timeoutSignal,
  });
};
