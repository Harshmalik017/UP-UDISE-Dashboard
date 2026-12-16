import { districts } from "@/lib/dashboard-data";
import { tab1 } from "@/lib/tab1";

export function districtProfile(districtId: string) {
  const district = districts.find(
    ({ district_id }) => district_id === districtId,
  );
  const profile = tab1.districts.find(
    (row) => row.district === district?.source_label,
  );
  if (!district || !profile) {
    throw new Error(`Missing source district profile: ${districtId}.`);
  }
  return { ...district, ...profile };
}
