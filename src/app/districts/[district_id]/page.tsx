import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Factsheet } from "@/components/factsheet";
import { districts } from "@/lib/dashboard-data";

export function generateStaticParams() {
  return districts.map(({ district_id }) => ({ district_id }));
}

async function DistrictContent({
  params,
}: {
  params: Promise<{ district_id: string }>;
}) {
  const { district_id } = await params;
  if (!districts.some((district) => district.district_id === district_id))
    notFound();
  return <Factsheet area={district_id} />;
}

export default function DistrictFactsheet({
  params,
}: {
  params: Promise<{ district_id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <section className="panel" aria-busy="true">
          <h1>District factsheet</h1>
          <p role="status">Loading district education indicators...</p>
        </section>
      }
    >
      <DistrictContent params={params} />
    </Suspense>
  );
}
