import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Factsheet } from "@/components/factsheet";
import { districts } from "@/lib/dashboard-data";
import type { Query } from "@/lib/dashboard-types";

export function generateStaticParams() {
  return districts.map(({ district_id }) => ({ district_id }));
}

async function DistrictContent({
  params,
  searchParams,
}: {
  params: Promise<{ district_id: string }>;
  searchParams: Promise<Query>;
}) {
  const { district_id } = await params;
  if (!districts.some((district) => district.district_id === district_id))
    notFound();
  const query = await searchParams;
  return <Factsheet area={district_id} query={query} />;
}

export default function DistrictFactsheet({
  params,
  searchParams,
}: {
  params: Promise<{ district_id: string }>;
  searchParams: Promise<Query>;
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
      <DistrictContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
