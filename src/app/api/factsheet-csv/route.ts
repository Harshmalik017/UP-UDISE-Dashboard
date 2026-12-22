import { NextResponse, type NextRequest } from "next/server";
import { areaNames } from "@/lib/dashboard-data";
import { reportCsv } from "@/lib/export-csv";
import { loadFactsheetReport } from "@/lib/factsheet-report";

export async function GET(request: NextRequest) {
  const area = request.nextUrl.searchParams.get("area");
  if (!area || !areaNames[area]) {
    return new NextResponse("Invalid or missing area.", { status: 400 });
  }

  try {
    const report = loadFactsheetReport(area);
    return new NextResponse(reportCsv(report), {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename=\"${area}-factsheet.csv\"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    console.error("Factsheet CSV export failed", area, error);
    return new NextResponse("Unable to generate CSV export.", { status: 500 });
  }
}
