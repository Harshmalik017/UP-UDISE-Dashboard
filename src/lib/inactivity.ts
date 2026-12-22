export const INACTIVITY_TIMEOUT_MS = 60 * 60 * 1000;

export function inactivityTimeRemaining(lastActivityAt: number, now: number) {
  return Math.max(0, INACTIVITY_TIMEOUT_MS - (now - lastActivityAt));
}
