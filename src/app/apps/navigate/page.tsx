import { redirect } from "next/navigation";

/** Canonical NavigateMyDay home for Google OAuth branding is `/apps/navigate/docs`. */
export default function NavigateLandingRedirect() {
  redirect("/apps/navigate/docs");
}
