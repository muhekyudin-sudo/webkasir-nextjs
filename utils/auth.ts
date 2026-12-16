import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { normalizeRole, type AppRole, type UserIdentity } from "@/utils/roles";

export type AuthenticatedUser = {
  id: string;
  email: string;
  displayName: string;
  role: AppRole | null;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export const getCurrentUser = cache(async (): Promise<AuthenticatedUser | null> => {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error) {
    if (error.name === "AuthSessionMissingError") return null;
    throw new Error("Sesi Supabase tidak dapat diverifikasi.", { cause: error });
  }

  const claims = data?.claims;
  if (!claims) return null;
  if (typeof claims.sub !== "string") return null;

  const appMetadata = isRecord(claims.app_metadata) ? claims.app_metadata : {};
  const userMetadata = isRecord(claims.user_metadata) ? claims.user_metadata : {};
  const email = typeof claims.email === "string" ? claims.email : "";
  const displayName =
    (typeof userMetadata.full_name === "string" && userMetadata.full_name) ||
    (typeof userMetadata.name === "string" && userMetadata.name) ||
    email ||
    "Pengguna";

  return {
    id: claims.sub,
    email,
    displayName,
    role: normalizeRole(appMetadata.role),
  };
});

export async function requireRole(allowedRoles: readonly AppRole[]): Promise<UserIdentity> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const role = user.role;
  if (!role || !allowedRoles.includes(role)) redirect("/akses-ditolak");
  return { ...user, role };
}
