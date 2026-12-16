import { ProductsPage } from "@/components/ProductsPage";
import { requireRole } from "@/utils/auth";

export default async function Page() {
  const user = await requireRole(["owner", "admin", "cashier"]);
  return <ProductsPage role={user.role} />;
}
