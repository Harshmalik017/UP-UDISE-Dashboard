"use client";

import { useFormStatus } from "react-dom";
import { LoadingIndicator } from "./loading-indicator";

export function SignOutPending() {
  const { pending } = useFormStatus();
  return pending ? <LoadingIndicator label="Signing out..." /> : null;
}
