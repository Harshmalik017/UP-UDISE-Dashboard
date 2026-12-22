import { Suspense } from "react";
import { EquityIntroduction } from "@/components/equity-plan-evidence";
import { LoginForm } from "@/components/login-form";
import { safeAuthRedirect } from "@/lib/auth-redirect";
import { loadApprovedDistrictMap } from "@/lib/boundary-data";
import { loadEquityBottomTen } from "@/lib/equity-bottom-ten";
import { signOut } from "./actions";

export const metadata = { title: "Sign in | UP Education" };

async function Login({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; signout_error?: string }>;
}) {
  const params = await searchParams;
  const map = loadApprovedDistrictMap();
  const sources = [
    ...new Set(loadEquityBottomTen().map(({ sourceLabel }) => sourceLabel)),
  ];
  return (
    <section className="login-panel" aria-labelledby="login-title">
      <div className="login-intro">
        {map ? (
          <figure className="login-map">
            <svg
              viewBox="0 0 510 490"
              role="img"
              aria-label="Illustrative map of Uttar Pradesh district boundaries"
            >
              {map.map((district) => (
                <path key={district.id} d={district.path} fillRule="evenodd" />
              ))}
            </svg>
          </figure>
        ) : (
          <p className="login-map-unavailable">
            Illustrative district map unavailable.
          </p>
        )}
        <EquityIntroduction sources={sources} />
      </div>
      <div className="login-content">
        <p className="login-form-eyebrow">Dashboard access</p>
        <h2 id="login-title">Sign in</h2>
        {params.signout_error && (
          <div className="login-signout-error">
            <p className="login-error" role="alert">
              Sign-out failed. Please try again.
            </p>
            <form action={signOut}>
              <button type="submit" className="control">
                Retry sign out
              </button>
            </form>
          </div>
        )}
        <LoginForm next={safeAuthRedirect(params.next ?? "/udise-plus")} />
      </div>
    </section>
  );
}

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <Suspense fallback={<p>Loading sign-in...</p>}>
      <Login searchParams={searchParams} />
    </Suspense>
  );
}
