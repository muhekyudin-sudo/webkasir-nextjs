import { ReportsPage } from "@/components/ReportsPage";
import { requireRole } from "@/utils/auth";

export default async function Page() {
  await requireRole(["owner", "admin"]);
  return <ReportsPage />;
}
