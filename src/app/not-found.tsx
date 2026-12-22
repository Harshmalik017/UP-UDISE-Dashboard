import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="stack">
      <h1>Page or district not found</h1>
      <p>
        This URL does not identify a supported page or one of the 75 canonical
        districts. No other district&apos;s values have been substituted.
      </p>
      <Link
        className={buttonVariants({ className: "justify-self-start" })}
        href="/udise-plus#districts"
      >
        Choose a district
      </Link>
    </div>
  );
}
