import { redirect } from "next/navigation";

/** Canonical NavigateMyDay home for Google OAuth branding is `/navigate/docs`. */
export default function NavigateLandingRedirect() {
  redirect("/navigate/docs");
}
