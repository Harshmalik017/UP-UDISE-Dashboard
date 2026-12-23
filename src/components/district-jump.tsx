"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EquitySelect } from "./equity-select";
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
        <EquitySelect
          label={label}
          value={autoNavigate ? (currentId ?? selected) : selected}
          options={sorted.map((district) => ({
            value: district.district_id,
            label: district.canonical_label,
          }))}
          onValueChange={(value) => {
            if (autoNavigate) {
              open(value);
            } else {
              setSelected(value);
            }
          }}
        />
        {!autoNavigate && (
          <Button type="submit">
            {buttonLabel} <ArrowRight aria-hidden="true" />
          </Button>
        )}
      </form>
      {pending && <LoadingIndicator label="Loading district factsheet..." />}
    </>
  );
}
