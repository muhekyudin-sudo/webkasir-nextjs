import { CashierPage } from "@/components/CashierPage";
import { requireRole } from "@/utils/auth";

export default async function Page() {
  await requireRole(["owner", "admin", "cashier"]);
  return <CashierPage />;
}
