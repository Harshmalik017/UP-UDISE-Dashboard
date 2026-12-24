import publication from "@/data/generated/finance.json";
import { once } from "@/lib/memo";
import type { FinancePublication } from "@/lib/finance";

export const loadFinance = once((): FinancePublication => {
  if (
    publication.schema_version !== 1 ||
    publication.source.sha256 !==
      "FB3D1ABCBC0AD96B2AF892840B1A97BAE204C4C89A6BBC2CA0B15932E31F8A08" ||
    publication.sheets.length !== 12 ||
    new Set(publication.sheets.map(({ name }) => name)).size !== 12
  ) {
    throw new Error("Invalid PAB finance publication.");
  }
  return publication;
});
