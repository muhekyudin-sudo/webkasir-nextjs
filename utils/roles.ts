export type AppRole = "owner" | "admin" | "cashier";

export type UserIdentity = {
  id: string;
  email: string;
  displayName: string;
  role: AppRole;
};

export const roleLabels: Record<AppRole, string> = {
  owner: "Owner",
  admin: "Admin",
  cashier: "Kasir",
};

const routePermissions: Record<string, readonly AppRole[]> = {
  "/dashboard": ["owner", "admin", "cashier"],
  "/kasir": ["owner", "admin", "cashier"],
  "/produk": ["owner", "admin", "cashier"],
  "/persediaan": ["owner", "admin"],
  "/transaksi": ["owner", "admin", "cashier"],
  "/laporan": ["owner", "admin"],
};

export function normalizeRole(value: unknown): AppRole | null {
  if (typeof value !== "string") return null;
  const role = value.trim().toLowerCase();
  return role === "owner" || role === "admin" || role === "cashier" || role === "kasir"
    ? role === "kasir" ? "cashier" : role
    : null;
}

export function canAccessPath(role: AppRole, pathname: string) {
  const route = Object.keys(routePermissions).find(
    (candidate) => pathname === candidate || pathname.startsWith(`${candidate}/`),
  );
  return route ? routePermissions[route].includes(role) : true;
}

export function getRoleNavigation(role: AppRole) {
  return Object.keys(routePermissions).filter((route) => canAccessPath(role, route));
}
