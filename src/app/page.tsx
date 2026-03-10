import { redirect } from "next/navigation";
import { getSiteConfig } from "@/lib/data";

export default function RootPage() {
  const config = getSiteConfig();
  const defaultLang = config.defaultLanguage || "en";

  redirect(`/${defaultLang}`);
}
