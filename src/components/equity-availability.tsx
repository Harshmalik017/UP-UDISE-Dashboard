import type { ReactNode } from "react";
import {
  Archive,
  FileQuestion,
  MapPin,
  MapPinOff,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";
import type { EquityTone } from "./equity-indicator-card";

type Status = "state" | "unpublished" | "withheld" | "external" | "partial";

const STATUSES: Record<
  Status,
  { label: string; hint: string; Icon: LucideIcon; tone: EquityTone }
> = {
  state: {
    label: "State level only",
    hint: "Published for Uttar Pradesh, not for each district",
    Icon: MapPin,
    tone: "blue",
  },
  unpublished: {
    label: "Not published",
    hint: "No verified figure is available",
    Icon: FileQuestion,
    tone: "amber",
  },
  withheld: {
    label: "Held back",
    hint: "Source values need checking first",
    Icon: ShieldAlert,
    tone: "rose",
  },
  external: {
    label: "Not in dashboard",
    hint: "Comes from another source that is not loaded",
    Icon: Archive,
    tone: "violet",
  },
  partial: {
    label: "Some districts missing",
    hint: "Reported for most districts, but not all",
    Icon: MapPinOff,
    tone: "teal",
  },
};

export function EquityAvailability({
  gaps,
  incomplete,
  districtCount,
}: {
  gaps: {
    indicator: string;
    status: Exclude<Status, "partial">;
    reason: string;
  }[];
  incomplete: {
    title: string;
    source: string;
    period: string;
    missing: string[];
  }[];
  districtCount: number;
}) {
  const rows: {
    key: string;
    indicator: string;
    status: Status;
    reason: ReactNode;
  }[] = [
    ...gaps.map(({ indicator, status, reason }) => ({
      key: indicator,
      indicator,
      status,
      reason,
    })),
    ...incomplete.map(({ title, source, period, missing }) => ({
      key: title,
      indicator: title,
      status: "partial" as const,
      reason: (
        <details>
          <summary>
            {missing.length} of {districtCount} districts have no reported value
            ({source} · {period})
          </summary>
          <p>{missing.join(", ")}</p>
        </details>
      ),
    })),
  ];
  const counts = (Object.keys(STATUSES) as Status[]).map((status) => ({
    status,
    count: rows.filter((row) => row.status === status).length,
  }));
  return (
    <>
      <ul className="equity-legend" aria-label="Status meanings">
        {counts.map(({ status, count }) => {
          const { label, hint, Icon, tone } = STATUSES[status];
          return (
            <li key={status} className={`equity-tone-${tone}`}>
              <span
                className="equity-icon equity-icon--small"
                aria-hidden="true"
              >
                <Icon size={16} />
              </span>
              <span>
                <strong>
                  {label} ({count})
                </strong>
                <small>{hint}</small>
              </span>
            </li>
          );
        })}
      </ul>
      <div className="table-scroll">
        <table
          className="equity-availability-table"
          aria-labelledby="equity-availability-title"
        >
          <thead>
            <tr>
              <th scope="col">Indicator</th>
              <th scope="col">Status</th>
              <th scope="col">What this means</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ key, indicator, status, reason }) => {
              const { label, Icon, tone } = STATUSES[status];
              return (
                <tr key={key}>
                  <th scope="row">{indicator}</th>
                  <td>
                    <span className={`equity-status-chip equity-tone-${tone}`}>
                      <Icon size={14} aria-hidden="true" /> {label}
                    </span>
                  </td>
                  <td>{reason}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
