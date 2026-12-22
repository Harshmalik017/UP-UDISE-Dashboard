"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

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
  const router = useRouter();
  const sorted = [...districts].sort((a, b) =>
    a.canonical_label.localeCompare(b.canonical_label),
  );
  const [selected, setSelected] = useState(
    currentId ?? sorted[0]?.district_id ?? "",
  );

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!autoNavigate && selected) {
      router.push(`/districts/${selected}`);
    }
  }

  return (
    <form
      className={`district-jump-form${autoNavigate ? " district-jump-inline" : ""}`}
      onSubmit={handleSubmit}
    >
      <label>
        {label}
        <select
          value={autoNavigate ? (currentId ?? selected) : selected}
          onChange={(event) => {
            if (autoNavigate) {
              router.push(`/districts/${event.target.value}`);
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
        <button type="submit" className="control primary">
          {buttonLabel} <ArrowRight size={16} aria-hidden="true" />
        </button>
      )}
    </form>
  );
}
