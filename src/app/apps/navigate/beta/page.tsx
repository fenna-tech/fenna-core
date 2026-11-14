import { redirect } from "next/navigation";
import { NAVIGATE_TESTFLIGHT_URL } from "@/lib/navigate-testflight";

/** Short link: fenna.tech/apps/navigate/beta → TestFlight. */
export default function NavigateBetaRedirect() {
  redirect(NAVIGATE_TESTFLIGHT_URL);
}
