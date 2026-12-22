import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Factsheet } from "@/components/factsheet";
import { districts } from "@/lib/dashboard-data";
import type { Query } from "@/lib/dashboard-types";

export const metadata: Metadata = {
  other: { "factsheet-in-dialog": "true" },
};

export function generateStaticParams() {
  return districts.map(({ district_id }) => ({ district_id }));
}

async function DistrictDialogContent({
  params,
  searchParams,
}: {
  params: Promise<{ district_id: string }>;
  searchParams: Promise<Query>;
}) {
  const { district_id } = await params;
  if (!districts.some((district) => district.district_id === district_id))
    notFound();
  return <Factsheet area={district_id} query={await searchParams} embedded />;
}

export default function DistrictFactsheetDialog({
  params,
  searchParams,
}: {
  params: Promise<{ district_id: string }>;
  searchParams: Promise<Query>;
}) {
  return (
    <Suspense
      fallback={
        <section className="panel factsheet-in-dialog" aria-busy="true">
          <h1>District factsheet</h1>
          <p role="status">Loading district education indicators...</p>
        </section>
      }
    >
      <DistrictDialogContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
