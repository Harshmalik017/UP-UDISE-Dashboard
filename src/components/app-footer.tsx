import { BoundaryNotices } from "@/components/boundary-notices";
import { LicencesDialog } from "@/components/licences-dialog";
import { ATTRIBUTION, DISCLAIMER } from "@/lib/catalogue";

export function AppFooter() {
  return (
    <footer className="app-footer">
      <p>
        {DISCLAIMER} Official portal:{" "}
        <a href="https://udiseplus.gov.in/">udiseplus.gov.in</a>.{" "}
        <LicencesDialog>
          <BoundaryNotices />
        </LicencesDialog>
      </p>
      <p>
        {ATTRIBUTION}{" "}
        <a href="https://www.linkedin.com/in/harshmalik017">
          Developer profile
        </a>
      </p>
    </footer>
  );
}
