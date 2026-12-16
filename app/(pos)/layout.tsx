import type { ReactNode } from "react";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { PosProvider } from "@/components/PosProvider";
import { requireRole } from "@/utils/auth";

export default function PosLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="auth-page">Memuat sesi...</div>}>
      <AuthenticatedLayout>{children}</AuthenticatedLayout>
    </Suspense>
  );
}

async function AuthenticatedLayout({ children }: { children: ReactNode }) {
  const user = await requireRole(["owner", "admin", "cashier"]);

  return (
    <PosProvider>
      <AppShell user={user}>{children}</AppShell>
    </PosProvider>
  );
}
