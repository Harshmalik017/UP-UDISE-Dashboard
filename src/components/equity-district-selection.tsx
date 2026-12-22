"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

const DistrictSelection = createContext<{
  selectedId: string;
  selectDistrict: (id: string) => void;
} | null>(null);

export function EquityDistrictSelection({ children }: { children: ReactNode }) {
  const [selectedId, selectDistrict] = useState("");
  return (
    <DistrictSelection value={{ selectedId, selectDistrict }}>
      {children}
    </DistrictSelection>
  );
}

export function useEquityDistrict() {
  const selection = useContext(DistrictSelection);
  if (!selection) {
    throw new Error(
      "Equity district controls require EquityDistrictSelection.",
    );
  }
  return selection;
}

export function EquityDistrictLink({
  districtId,
  children,
}: {
  districtId: string;
  children: ReactNode;
}) {
  const { selectDistrict } = useEquityDistrict();
  return (
    <a
      className="equity-control"
      href="#district-planning-title"
      onClick={() => selectDistrict(districtId)}
    >
      {children}
    </a>
  );
}
