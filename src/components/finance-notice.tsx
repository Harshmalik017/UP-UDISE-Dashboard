import React from "react";
import { TriangleAlert } from "lucide-react";

export function FinanceNotice({
  variant,
  title,
  children,
}: {
  variant: "issue" | "note";
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`finance-notice finance-notice--${variant}`}
      role="note"
      aria-label={`${variant === "issue" ? "Issue" : "Note"}: ${title}`}
    >
      <TriangleAlert size={18} aria-hidden="true" />
      <div className="finance-notice-body">
        <strong>{title}</strong>
        <div>{children}</div>
      </div>
    </div>
  );
}
