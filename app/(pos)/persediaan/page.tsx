import { InventoryPage } from "@/components/InventoryPage";
import { requireRole } from "@/utils/auth";

export default async function Page() {
  await requireRole(["owner", "admin"]);
  return <InventoryPage />;
}
