"use server";

import { redirect } from "next/navigation";
import { createActionClient } from "@/lib/supabase";
import { safeAuthRedirect } from "@/lib/auth-redirect";

export async function signIn(_state: string, formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");
  if (
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string" ||
    !password
  ) {
    return "Enter your email and password.";
  }

  const supabase = await createActionClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error) {
    if (error.status === 400 || error.status === 401) {
      return "Unable to sign in. Check your email and password.";
    }
    console.error("Supabase sign-in failed.", error.status, error.code);
    return "Sign-in is unavailable. Please try again later.";
  }
  redirect(safeAuthRedirect(formData.get("next")));
}

export async function signOut() {
  const supabase = await createActionClient();
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) {
    console.error("Supabase sign-out failed.", error.status, error.code);
    redirect("/login?signout_error=1");
  }
  redirect("/login");
}
