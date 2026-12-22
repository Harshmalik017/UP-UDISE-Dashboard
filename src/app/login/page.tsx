import { Suspense } from "react";
import { AppFooter } from "@/components/app-footer";
import { EquityIntroduction } from "@/components/equity-plan-evidence";
import { LoginForm } from "@/components/login-form";
import { loadApprovedDistrictMap } from "@/lib/boundary-data";
import { loadEquitySourceLabels } from "@/lib/equity-bottom-ten";
import { signOut } from "./actions";
import { SignOutPending } from "@/components/signout-pending";
import { LoadingIndicator } from "@/components/loading-indicator";

export const metadata = { title: "Sign in | UP Education" };

async function Login({
  searchParams,
}: {
  searchParams: Promise<{ signout_error?: string }>;
}) {
  const params = await searchParams;
  const map = loadApprovedDistrictMap();
  const sources = loadEquitySourceLabels();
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
              <SignOutPending />
              <button type="submit" className="control">
                Retry sign out
              </button>
            </form>
          </div>
        )}
        <LoginForm />
      </div>
    </section>
  );
}

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <div className="login-page">
      <Suspense fallback={<LoadingIndicator label="Loading sign-in..." />}>
        <Login searchParams={searchParams} />
      </Suspense>
      <AppFooter />
    </div>
  );
}
