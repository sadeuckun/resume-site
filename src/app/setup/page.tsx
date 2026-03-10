import { redirect } from "next/navigation";
import { SetupWizard } from "./SetupWizard";

export default function SetupPage() {
  if (process.env.NODE_ENV !== "development") {
    redirect("/");
  }

  return <SetupWizard />;
}
