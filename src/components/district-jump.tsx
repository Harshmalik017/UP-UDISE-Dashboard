"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useDistrictDialog } from "./district-dialog";
import { LoadingIndicator } from "./loading-indicator";

export function DistrictJump({
  districts,
  currentId,
  label = "Select district",
  buttonLabel = "Open district",
  autoNavigate = false,
}: {
  districts: { district_id: string; canonical_label: string }[];
  currentId?: string;
  label?: string;
  buttonLabel?: string;
  autoNavigate?: boolean;
}) {
  const { open, pending } = useDistrictDialog();
  const sorted = [...districts].sort((a, b) =>
    a.canonical_label.localeCompare(b.canonical_label),
  );
  const [selected, setSelected] = useState(
    currentId ?? sorted[0]?.district_id ?? "",
  );

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!autoNavigate && selected) {
      open(selected);
    }
  }

  return (
    <>
      <form
        className={`district-jump-form flex flex-wrap items-center gap-3 rounded-xl border border-orange-200 bg-orange-50 p-3 ${autoNavigate ? "justify-end" : ""}`}
        onSubmit={handleSubmit}
      >
        <label className="flex min-w-0 flex-[1_1_15rem] flex-wrap items-center gap-2 !text-sm font-semibold text-orange-950">
          <span className="shrink-0">{label}</span>
          <select
            className="!mt-0 !w-auto min-w-32 flex-1 !border-orange-300 !bg-white !text-orange-950"
            value={autoNavigate ? (currentId ?? selected) : selected}
            onChange={(event) => {
              if (autoNavigate) {
                open(event.target.value);
              } else {
                setSelected(event.target.value);
              }
            }}
          >
            {sorted.map((district) => (
              <option key={district.district_id} value={district.district_id}>
                {district.canonical_label}
              </option>
            ))}
          </select>
        </label>
        {!autoNavigate && (
          <button
            type="submit"
            className="control !border-orange-800 !bg-orange-800 !text-white hover:!bg-orange-900"
          >
            {buttonLabel} <ArrowRight size={16} aria-hidden="true" />
          </button>
        )}
      </form>
      {pending && <LoadingIndicator label="Loading district factsheet..." />}
    </>
  );
}
