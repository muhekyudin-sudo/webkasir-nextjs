import { TransactionsPage } from "@/components/TransactionsPage";
import { requireRole } from "@/utils/auth";

export default async function Page() {
  const user = await requireRole(["owner", "admin", "cashier"]);
  return <TransactionsPage role={user.role} />;
}
