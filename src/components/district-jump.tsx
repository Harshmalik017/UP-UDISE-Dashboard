"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export function DistrictJump({
  districts,
  currentId,
  label = "Select district",
  buttonLabel = "Open district",
}: {
  districts: { district_id: string; canonical_label: string }[];
  currentId?: string;
  label?: string;
  buttonLabel?: string;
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
    if (selected) {
      router.push(`/districts/${selected}`);
    }
  }

  return (
    <form className="district-jump-form" onSubmit={handleSubmit}>
      <label>
        {label}
        <select
          value={selected}
          onChange={(event) => setSelected(event.target.value)}
        >
          {sorted.map((district) => (
            <option key={district.district_id} value={district.district_id}>
              {district.canonical_label}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="control primary">
        {buttonLabel} <ArrowRight size={16} aria-hidden="true" />
      </button>
    </form>
  );
}
