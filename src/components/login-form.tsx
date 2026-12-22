"use client";

import { useActionState } from "react";
import { ArrowRight, LockKeyhole, Mail } from "lucide-react";
import { signIn } from "@/app/login/actions";

export function LoginForm({ next }: { next: string }) {
  const [message, action, pending] = useActionState(signIn, "");
  return (
    <form action={action} className="login-form">
      <input type="hidden" name="next" value={next} />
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
