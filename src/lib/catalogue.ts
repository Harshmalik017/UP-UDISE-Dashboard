export const TOPICS = [
  ["school-profile", "School profile"],
  ["infrastructure", "Infrastructure"],
  ["digital-facilities", "Digital facilities"],
  ["teachers", "Teachers"],
  ["enrolment", "Enrolment"],
  ["inclusion", "Inclusion"],
  ["progression", "Progression"],
  ["pgi", "District performance"],
  ["parakh", "Learning outcomes"],
  ["finance", "Finance"],
] as const;

export const EQUITY_REPORT_TOPICS = ["inclusion", "finance"] as const;
export const EQUITY_REPORT_ANCHOR = "planning-reports";
export const EQUITY_INDEX_TITLES: Record<string, string> = {
  "25": "Table 25: Gross Enrolment Ratio (GER) by social groups and level of school education, state Uttar Pradesh, UDISE+, 2025-26",
  "26": "Table 26: Age Specific Enrolment Rate (ASER) by Gender and Level of School Education, state Uttar Pradesh, UDISE+, 2025-26",
  "27": "Table 27: Gender Parity Index (GPI) of GER by Level of School Education, state Uttar Pradesh, UDISE+, 2025-26",
  "33": "Table 33: Retention rate by level of education and gender, state Uttar Pradesh, UDISE+, 2025-26",
  "37": "Table 37: Percentage of government expenditure on education, state Uttar Pradesh, 2005-06 to 2025-26",
  "39": "Table 39: Budgeted expenditure on elementary education (Revenue account)- Total expenditure (Rupees in Thousands) by years, state Uttar Pradesh, 2014-15 to 2022-23",
  "40": "Table 40: Budgeted expenditure on secondary education (Revenue Account)- Total expenditure (Rupees in Thousands) by years, state Uttar Pradesh, 2014-15 to 2022-23",
  "10a":
    "Table 10a: Percentage of students who were taking/had taken private coaching during the current academic year by gender and residence, according to states, India, CMS, 2025",
  "10b":
    "Table 10b: Average expenditure (Rupees) on private coaching per student made by household currently enrolled in school education during the current academic year by levels of current enrolment, gender and residence, according to states, India, CMS, 2025",
  "40b":
    "Table 40b: Average expenditure (Rupees) per student made by household on currently enrolled in school education during the current academic year by level of current enrolment, according to gender, residence and states, India, CMS, 2025",
  "40c":
    "Table 40c: Average expenditure (Rupees) per student on school expenditure made by household during the current academic year by type of school for each level of enrolment and management, according to states, India, CMS Education, 2025",
  "40d":
    "Table 40d: Average expenditure (Rupees) per student made by household on school education by items of expenditure, residence and gender, according to states, India, CMS Education, 2025",
};
export const ANALYTICS_TOPICS = TOPICS.filter(
  ([slug]) => !EQUITY_REPORT_TOPICS.some((topic) => slug === topic),
);

export const CHART_COLOURS = Array.from(
  { length: 6 },
  (_, index) => `var(--palette-chart-${index + 1})`,
);

const SOURCE_LABELS: Record<string, string> = {
  "CAMS background survey": "CAMS background survey",
  "CMS household survey": "CMS household survey",
  "District PGI": "District Performance Grading Index (PGI)",
  "Education finance": "Education finance",
  "Government education expenditure (percentage)":
    "Government education expenditure (%)",
  "PARAKH Rashtriya Sarvekshan": "PARAKH Rashtriya Sarvekshan",
  "UDISE+ core": "UDISE+",
};

export function sourceLabel(sourceFamily: string): string {
  if (!sourceFamily.trim()) throw new Error("Missing data source family.");
  return SOURCE_LABELS[sourceFamily] ?? sourceFamily;
}

export const DISCLAIMER =
  "This dashboard is for demonstration and analysis. It is not an official Government of Uttar Pradesh website. For official records and services, contact the concerned department.";
export const ATTRIBUTION =
  "© 2026 Developer Details (Data Consultant). All Rights Reserved.";

export function formatValue(value: number | string | null): string {
  if (value === null) return "No data (blank source cell)";
  return typeof value === "number"
    ? value.toLocaleString("en-IN", { maximumFractionDigits: 2 })
    : value;
}

export function formatMeasuredValue(
  value: number | string | null,
  unit: string,
): string {
  const formatted = formatValue(value);
  return typeof value === "number" && unit !== "count"
    ? `${formatted}${unit === "percent" ? "" : " "}${unitLabel(unit)}`
    : formatted;
}

export function dimensionLabel(dimensions: Record<string, string>): string {
  const entries = Object.entries(dimensions);
  return entries.length
    ? entries
        .map(([key, value]) => `${dimensionName(key)}: ${plainLabel(value)}`)
        .join(" / ")
    : "All available categories";
}

export function plainLabel(value: string): string {
  return value
    .replace(
      /Average Performance of Students in (.+?) for (?:Foundational|Preparatory|Middle) Stage\s*\(Grade\s*(\d)\)/gi,
      "$1 / Grade $2",
    )
    .split(">")
    .map((part) => part.trim().replace(/:$/, ""))
    .filter(
      (part) =>
        part &&
        !/^(gender|level of school education|infrastructure facilities|school management|year|PGI by year)$/i.test(
          part,
        ),
    )
    .map((part) => (/^all management$/i.test(part) ? "All schools" : part))
    .map((part) =>
      /^state government(?: schools)?$/i.test(part)
        ? "State Government Schools"
        : part,
    )
    .join(" / ");
}

export function dimensionName(value: string): string {
  return plainLabel(value.replace(/\s*\[[A-Z]+\]$/, ""))
    .replace(/^Magagement$/i, "Management")
    .replace(/^Level of education$/i, "Education level");
}

const INDICATOR_NAMES: Record<string, string> = {
  "1": "Schools by education level",
  "2": "Schools by management and category",
  "3": "School facilities",
  "4": "Digital facilities in all schools",
  "5": "Digital facilities from upper primary onwards",
  "6": "Digital facilities in secondary and higher secondary schools",
  "7": "Primary schools with early childhood facilities",
  "8": "Access to schooling",
  "9": "Teachers by school management",
  "9a": "Teachers by education level",
  "10": "Schools with low enrolment or a single teacher",
  "10a": "Students taking private coaching",
  "10b": "Household spending on private coaching",
  "11": "Schools by teacher requirement",
  "12": "Teacher requirement by education level",
  "13": "Students per teacher, excluding pre-primary",
  "14": "Students per teacher by school level",
  "15": "Student enrolment by education level",
  "16": "All student enrolment",
  "17": "General category student enrolment",
  "18": "Scheduled Caste student enrolment",
  "19": "Scheduled Tribe student enrolment",
  "20": "Other Backward Classes student enrolment",
  "21": "Muslim student enrolment",
  "22": "Enrolment of children with special needs",
  "23": "Share of enrolment of children with special needs",
  "24": "Grade 1 entrants with pre-primary experience",
  "25": "Gross enrolment ratio",
  "26": "Age-specific enrolment rate",
  "27": "Gender parity in enrolment",
  "28": "Promotion rate",
  "29": "Repetition rate",
  "30": "Dropout rate",
  "31": "Transition rate",
  "32": "Retention rate by social group",
  "33": "Retention rate by education level",
  "34": "Projected population",
  "35": "District performance grades",
  "36": "School attendance among children aged 6 to 17",
  "37": "Government spending on education (%)",
  "38": "Education and training expenditure",
  "39": "Elementary education budget",
  "40": "Secondary education budget",
  "40a": "Education spending per child",
  "40b": "Household spending per student",
  "40c": "School expenditure by school type",
  "40d": "Household spending by expense",
  "41": "Grade 3 learning performance",
  "42": "Grade 6 learning performance",
  "43": "Grade 9 learning performance",
  "44": "Proficient students by grade and subject",
  "45": "Students by proficiency level",
  "45a": "Grade 3 proficiency by background",
  "45b": "Grade 6 proficiency by background",
  "45c": "Grade 9 proficiency by background",
  "46": "Primary schools by number of teachers",
  "47": "Upper primary schools by number of teachers",
};

export function indicatorLabel(table: {
  sheet: string;
  title: string;
}): string {
  return (
    INDICATOR_NAMES[table.sheet.replace(/^Tab-/, "")] ??
    plainLabel(table.title.replace(/^Table\s+[\da-z]+:\s*/i, ""))
  );
}

export function unitLabel(unit: string): string {
  return (
    (
      {
        count: "Number",
        percent: "%",
        "ratio/index": "Ratio / index",
        "categorical grade": "Grade",
      } as Record<string, string>
    )[unit] ?? unit
  );
}

export function omissionStatements(omissions: Omission[]): string[] {
  const groups = new Map<string, number>();
  for (const omission of omissions) {
    const reason = omission.reason.replace(
      /^WB-(?:IN|UP)!Tab-[\da-z]+![A-Z]+: /,
      "",
    );
    const label = `${omission.table_id}: ${reason}`;
    groups.set(label, (groups.get(label) ?? 0) + 1);
  }
  return [...groups].map(
    ([reason, count]) => `${count} source binding(s) omitted - ${reason}`,
  );
}
import type { Omission } from "./dashboard-types";
