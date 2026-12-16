import { DashboardPage } from "@/components/DashboardPage";
import { requireRole } from "@/utils/auth";

export default async function Page() {
  const user = await requireRole(["owner", "admin", "cashier"]);
  return <DashboardPage role={user.role} displayName={user.displayName} />;
}
