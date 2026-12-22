import statePartition from "@/data/generated/partitions/school-profile/state/2025-26.json";
import districtPartition from "@/data/generated/partitions/school-profile/district/2025-26.json";

export const LEVELS = statePartition.levels;

export type Block = {
  counts: Record<string, number>;
  total: number;
  percentages: Record<string, number>;
};

export type Area = {
  state: string;
  district: string;
  aspirational: boolean;
  allManagement: Block;
  stateGovernment: Block;
};

export type Tab1Data = {
  source: { file: string; sha256: string; sheet: string; title: string };
  levels: string[];
  state: Area;
  districts: Area[];
  reconciliation: string;
};

const state = statePartition.observations[0];
if (!state) {
  throw new Error("The verified Tab-1 state partition is empty.");
}

export const tab1: Tab1Data = {
  source: statePartition.source,
  levels: statePartition.levels,
  state,
  districts: districtPartition.observations,
  reconciliation: statePartition.reconciliation,
};

export function formatCount(value: number): string {
  return value.toLocaleString("en-IN");
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}
