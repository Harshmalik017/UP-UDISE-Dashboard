"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, LockKeyhole, Mail } from "lucide-react";
import { signIn } from "@/app/login/actions";
import { LoadingIndicator } from "./loading-indicator";

export function LoginForm() {
  const router = useRouter();
  const [message, action, pending] = useActionState(signIn, "");
  useEffect(() => {
    router.prefetch("/district-wise-gaps");
  }, [router]);

  return (
    <form action={action} className="login-form">
      <div className="login-input">
        <Mail size={18} aria-hidden="true" />
        <input
          id="login-email"
          name="email"
          type="email"
          aria-label="Email"
          autoComplete="username"
          placeholder="name@example.com"
          required
        />
      </div>
      <div className="login-input">
        <LockKeyhole size={18} aria-hidden="true" />
        <input
          id="login-password"
          name="password"
          type="password"
          aria-label="Password"
          autoComplete="current-password"
          placeholder="Enter your password"
          required
        />
      </div>
      {message && (
        <p className="login-error" role="alert">
          {message}
        </p>
      )}
      {pending && <LoadingIndicator label="Signing in..." />}
      <button
        className="control primary login-submit"
        type="submit"
        disabled={pending}
      >
        {pending ? "Signing in..." : "Sign in"}
        <ArrowRight size={18} aria-hidden="true" />
      </button>
    </form>
  );
}
