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
        className="district-jump-form"
        data-auto-navigate={autoNavigate}
        onSubmit={handleSubmit}
      >
        <label className="district-jump-label">
          <span>{label}</span>
          <select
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
          <button type="submit" className="control district-jump-submit">
            {buttonLabel} <ArrowRight size={16} aria-hidden="true" />
          </button>
        )}
      </form>
      {pending && <LoadingIndicator label="Loading district factsheet..." />}
    </>
  );
}
