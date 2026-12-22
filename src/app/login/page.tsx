import { Suspense } from "react";
import { CircleAlert } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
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
      <Card className="login-content bg-transparent ring-0">
        <CardHeader className="px-0">
          <p className="m-0 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
            Dashboard access
          </p>
          <h2 id="login-title" className="m-0 text-2xl font-bold">
            Sign in
          </h2>
        </CardHeader>
        <CardContent className="grid gap-4 px-0">
          {params.signout_error && (
            <Alert variant="destructive">
              <CircleAlert aria-hidden="true" />
              <AlertDescription>
                Sign-out failed. Please try again.
                <form action={signOut} className="mt-2">
                  <SignOutPending />
                  <Button type="submit" variant="outline" size="sm">
                    Retry sign out
                  </Button>
                </form>
              </AlertDescription>
            </Alert>
          )}
          <LoginForm />
        </CardContent>
      </Card>
    </section>
  );
}

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <div className="login-page">
      <Suspense fallback={<LoadingIndicator label="Loading sign-in..." />}>
        <Login searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
