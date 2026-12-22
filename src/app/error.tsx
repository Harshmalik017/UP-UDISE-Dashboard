"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Dashboard route failed", error);
  }, [error]);
  return (
    <section className="notice" role="alert">
      <h1>Unable to load this view</h1>
      <p>
        The data could not be verified or loaded. No substitute values are
        shown. Retry or run the documented data validation commands.
      </p>
      <button className="control" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
