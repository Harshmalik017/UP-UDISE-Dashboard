import { Spinner } from "@/components/ui/spinner";

export function LoadingIndicator({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="loading-indicator" role="status" aria-live="polite">
      <Spinner className="size-10" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
