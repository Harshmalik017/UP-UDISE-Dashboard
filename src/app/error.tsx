"use client";

import { useEffect } from "react";
import { CircleAlert, RotateCcw } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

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
    <Alert variant="destructive" className="mx-auto max-w-2xl p-5">
      <CircleAlert aria-hidden="true" />
      <AlertTitle>
        <h1 className="m-0 text-lg">Unable to load this view</h1>
      </AlertTitle>
      <AlertDescription className="grid justify-items-start gap-3">
        <p>
          The data could not be verified or loaded. No substitute values are
          shown. Retry or run the documented data validation commands.
        </p>
        <Button onClick={reset}>
          <RotateCcw aria-hidden="true" /> Try again
        </Button>
      </AlertDescription>
    </Alert>
  );
}
