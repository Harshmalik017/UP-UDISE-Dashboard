import { Spinner } from "@/components/ui/spinner";
import type { ReactNode } from "react";

export function LoadingIndicator({
  label = "Loading...",
  children,
}: {
  label?: string;
  children?: ReactNode;
}) {
  return (
    <div className="loading-indicator" role="status" aria-live="polite">
      <Spinner className="size-10" aria-hidden="true" />
      <span>{label}</span>
      {children}
    </div>
  );
}
