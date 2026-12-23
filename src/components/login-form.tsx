"use client";

import { useActionState, useEffect, useState } from "react";
import {
  ArrowRight,
  CircleAlert,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from "lucide-react";
import { signIn } from "@/app/login/actions";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { LoadingIndicator } from "./loading-indicator";

const iconClass =
  "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground";

function SignInProgress() {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), 15_000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <LoadingIndicator label="Signing in...">
      {slow && (
        <p className="max-w-md px-4 text-center">
          This is taking longer than expected.{" "}
          <a href="/login">Reload sign-in</a> if it does not finish.
        </p>
      )}
    </LoadingIndicator>
  );
}

export function LoginForm() {
  const [message, action, pending] = useActionState(signIn, "");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={action}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="login-email">Email</FieldLabel>
          <div className="relative">
            <Mail className={iconClass} aria-hidden="true" />
            <Input
              id="login-email"
              name="email"
              type="email"
              autoComplete="username"
              placeholder="name@example.com"
              className="pl-10"
              required
            />
          </div>
        </Field>
        <Field>
          <FieldLabel htmlFor="login-password">Password</FieldLabel>
          <div className="relative">
            <LockKeyhole className={iconClass} aria-hidden="true" />
            <Input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              className="px-10"
              required
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-1/2 right-0.5 -translate-y-1/2 active:-translate-y-1/2!"
              aria-label="Show password"
              aria-pressed={showPassword}
              onClick={() => setShowPassword((value) => !value)}
            >
              {showPassword ? (
                <EyeOff aria-hidden="true" />
              ) : (
                <Eye aria-hidden="true" />
              )}
            </Button>
          </div>
        </Field>
        {message && (
          <Alert variant="destructive">
            <CircleAlert aria-hidden="true" />
            <AlertDescription>{message}</AlertDescription>
          </Alert>
        )}
        {pending && <SignInProgress />}
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Signing in..." : "Sign in"}
          {pending ? (
            <Spinner aria-hidden="true" />
          ) : (
            <ArrowRight aria-hidden="true" />
          )}
        </Button>
      </FieldGroup>
    </form>
  );
}
