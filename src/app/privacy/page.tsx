import { redirect } from "next/navigation";

// Blueprint moved privacy to /legal/privacy — redirect old route
export default function PrivacyRedirect() {
  redirect("/legal/privacy");
}
