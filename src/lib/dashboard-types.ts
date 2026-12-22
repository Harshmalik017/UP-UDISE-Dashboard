export type Binding = {
  binding_key: string;
  indicator_id: string;
  header_path: string;
  value_type: string;
  unit: string;
  unit_status: string;
  reference_period: string;
  source_family: string;
  workbook_code: string;
  sheet: string;
};

export type Observation = {
  indicator_id: string;
  geography: { type: "state" | "district"; id: string };
  source_period: string;
  estimate_status: string | null;
  dimensions: Record<string, string>;
  value: number | string | null;
  value_status: "observed" | "unresolved_marker" | "categorical_grade";
  unit: string;
  unit_status: string;
  provenance: {
    binding_key: string;
    workbook_code: string;
    sheet: string;
    cell: string;
  };
};

export type TableInfo = {
  table_id: string;
  domain: string;
  file: string;
  title: string;
  note: string;
  workbook_code: string;
  sheet: string;
  source_period: string;
  binding_count: number;
  observation_count: number;
  district_count: number;
  state_count: number;
  history_supported: boolean;
  district_coverage_reason: string;
  bytes: number;
  gzip_bytes: number;
  sha256: string;
};

export type Omission = {
  table_id: string;
  binding_key: string;
  indicator_id: string;
  reason: string;
};

export type Manifest = {
  schema_version: number;
  status: "partial";
  source_hashes: Record<string, string>;
  tables: TableInfo[];
  omissions: Omission[];
  limitations: string[];
  default_tables: Record<string, string>;
  factsheets_sha256: string;
  dictionary_sha256: string;
  factsheets_file: string;
  dictionary_file: string;
};

export type Partition = {
  table_id: string;
  bindings: Binding[];
  observations: Observation[];
};

export type Query = Record<string, string | string[] | undefined>;

export type MapDistrict = {
  id: string;
  name: string;
  path: string;
  label: { x: number; y: number };
};

export type MapObservation = Pick<
  Observation,
  "geography" | "source_period" | "value" | "value_status" | "unit"
>;

export type ReportRow = {
  geography: string;
  indicator_id: string;
  indicator: string;
  period: string;
  dimensions: string;
  value: number | string | null;
  status: string;
  unit: string;
  unit_status: string;
  source: string;
  value_type: string;
  source_sha256: string;
};

export type Report = {
  title: string;
  filters: string;
  rows: ReportRow[];
  omissions: string[];
  chart?: { title: string; rows: ReportRow[] };
  charts?: { title: string; rows: ReportRow[] }[];
};
