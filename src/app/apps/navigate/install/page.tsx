import { redirect } from "next/navigation";
import { NAVIGATE_TESTFLIGHT_URL } from "@/lib/navigate-testflight";

/** Short link: fenna.tech/apps/navigate/install → TestFlight. */
export default function NavigateInstallRedirect() {
  redirect(NAVIGATE_TESTFLIGHT_URL);
}
