/** Memoises a zero-argument loader for the lifetime of the server process. */
export function once<T>(load: () => T): () => T {
  let loaded = false;
  let value: T;
  return () => {
    if (!loaded) {
      value = load();
      loaded = true;
    }
    return value;
  };
}

/** Memoises a keyed loader, evicting the oldest entry once `limit` is reached. */
export function memoizeByKey<K, V>(
  load: (key: K) => V,
  limit = Infinity,
): (key: K) => V {
  const entries = new Map<K, V>();
  return (key) => {
    if (entries.has(key)) return entries.get(key) as V;
    const value = load(key);
    if (entries.size >= limit) {
      entries.delete(entries.keys().next().value as K);
    }
    entries.set(key, value);
    return value;
  };
}
