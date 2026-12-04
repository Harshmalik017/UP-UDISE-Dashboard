import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Svg,
  Rect,
  Line,
} from "@react-pdf/renderer";
import { ATTRIBUTION, DISCLAIMER, formatValue } from "@/lib/catalogue";
import type { Report } from "@/lib/dashboard-types";

const styles = StyleSheet.create({
  page: {
    paddingTop: 25,
    paddingBottom: 87,
    paddingHorizontal: 25,
    fontFamily: "Helvetica",
    fontSize: 8.5,
    lineHeight: 1.4,
    color: "#14284B",
  },
  header: { marginBottom: 10 },
  title: { fontSize: 16, marginBottom: 5 },
  row: {
    flexDirection: "row",
    borderBottomWidth: 0.4,
    borderBottomColor: "#6B7A90",
    paddingVertical: 5,
  },
  columnTitle: { width: "43%", paddingRight: 8 },
  column: { width: "19%", paddingRight: 8 },
  footer: {
    position: "absolute",
    bottom: 28,
    left: 25,
    right: 25,
    fontSize: 8,
    lineHeight: 1.15,
  },
  omission: { marginVertical: 4, fontSize: 8 },
});

function ReportChart({ chart }: { chart: NonNullable<Report["chart"]> }) {
  const numeric = chart.rows.filter(
    (row): row is typeof row & { value: number } =>
      row.status === "observed" && typeof row.value === "number",
  );
  if (!numeric.length) return null;
  const unit = numeric[0].unit;
  const period = numeric[0].period;
  if (numeric.some((row) => row.unit !== unit || row.period !== period))
    throw new Error(
      "PDF chart rows must share the same unit and source period.",
    );
  const minimum = Math.min(0, ...numeric.map((row) => row.value));
  const maximum = Math.max(0, ...numeric.map((row) => row.value));
  const span = maximum - minimum || 1;
  const x = (value: number) => 280 + ((value - minimum) / span) * 340;
  const chunks = Array.from(
    { length: Math.ceil(numeric.length / 10) },
    (_, index) => numeric.slice(index * 10, (index + 1) * 10),
  );
  return (
    <>
      {chunks.map((chunk, index) => (
        <View key={index} wrap={false} style={{ marginBottom: 12 }}>
          <Text style={{ fontSize: 11, marginBottom: 5 }}>
            {chart.title}
            {index ? " (continued)" : ""}
          </Text>
          <Text style={{ marginBottom: 6 }}>
            {unit} | {period} | Purple bars: observed values. Missing values are
            omitted, not zero.
          </Text>
          {chunk.map((row, rowIndex) => (
            <View
              key={rowIndex}
              style={{
                flexDirection: "row",
                alignItems: "center",
                minHeight: 24,
              }}
            >
              <Text style={{ width: 272, paddingRight: 8, fontSize: 8 }}>
                {chart.rows.every((item) => item.geography === row.geography)
                  ? row.indicator
                  : new Set(chart.rows.map((item) => item.indicator_id)).size >
                      1
                    ? `${row.geography} - ${row.indicator}`
                    : row.geography}
              </Text>
              <Svg width={348} height={20} viewBox="0 0 348 20">
                <Line
                  x1={x(0) - 272}
                  x2={x(0) - 272}
                  y1={0}
                  y2={20}
                  stroke="#6B7A90"
                  strokeWidth={0.7}
                />
                <Rect
                  x={Math.min(x(0), x(row.value)) - 272}
                  y={4}
                  width={Math.abs(x(row.value) - x(0))}
                  height={12}
                  fill="#7c57c9"
                />
              </Svg>
              <Text style={{ width: 130, paddingLeft: 10, fontSize: 8 }}>
                {formatValue(row.value)}
              </Text>
            </View>
          ))}
        </View>
      ))}
    </>
  );
}

export function PdfReport({ report }: { report: Report }) {
  return (
    <Document
      title={report.title}
      author="Developer Details (Data Consultant)"
      language="en"
    >
      <Page size={[842, 595]} style={styles.page} wrap>
        <View fixed style={styles.header}>
          <Text style={styles.title}>{report.title}</Text>
          <Text>{report.filters}</Text>
        </View>
        <View fixed style={styles.footer}>
          <Text>{DISCLAIMER}</Text>
          <Text>{ATTRIBUTION}</Text>
          <Text>
            Official portal: https://udiseplus.gov.in/ | Source workbook hashes
            and definitions: Methodology in the dashboard.
          </Text>
        </View>
        <Text
          fixed
          style={{ position: "absolute", bottom: 12, left: 25, fontSize: 8 }}
          render={({ pageNumber, totalPages }) =>
            `Page ${pageNumber} of ${totalPages}`
          }
        />
        {report.chart && <ReportChart chart={report.chart} />}
        {report.charts?.map((chart, index) => (
          <ReportChart key={index} chart={chart} />
        ))}
        <View fixed style={styles.row}>
          <Text style={styles.columnTitle}>
            Indicator / source / dimensions
          </Text>
          <Text style={styles.column}>Geography</Text>
          <Text style={styles.column}>Value / unit / status</Text>
          <Text style={styles.column}>Period</Text>
        </View>
        {report.rows.map((row, index) => (
          <View key={index} style={styles.row} wrap={false}>
            <View style={styles.columnTitle}>
              <Text>{row.indicator}</Text>
              <Text>{row.indicator_id}</Text>
              <Text>{row.source}</Text>
              <Text>{row.dimensions}</Text>
            </View>
            <Text style={styles.column}>{row.geography}</Text>
            <View style={styles.column}>
              <Text>
                {row.status === "unresolved_marker"
                  ? `No data (${row.value ?? "blank"})`
                  : formatValue(row.value)}
              </Text>
              <Text>{row.unit}</Text>
              <Text>{row.status}</Text>
              <Text>{row.unit_status}</Text>
            </View>
            <Text style={styles.column}>{row.period}</Text>
          </View>
        ))}
        <Text style={{ marginTop: 12, fontSize: 11 }}>
          Omissions and limitations ({report.omissions.length})
        </Text>
        {report.omissions.map((reason, index) => (
          <Text style={styles.omission} key={index}>
            {reason}
          </Text>
        ))}
      </Page>
    </Document>
  );
}
