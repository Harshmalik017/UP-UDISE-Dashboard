import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False while this component hydrates, so that it matches the server markup
 * even when a parent has already read browser-only state. */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
