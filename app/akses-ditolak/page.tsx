import { Suspense } from "react";
import Link from "next/link";
import { LogoutButton } from "@/components/LogoutButton";
import { getCurrentUser } from "@/utils/auth";
import { roleLabels } from "@/utils/roles";

export default function AccessDeniedPage() {
  return (
    <Suspense fallback={<main className="auth-page">Memuat informasi akses...</main>}>
      <AccessDeniedContent />
    </Suspense>
  );
}

async function AccessDeniedContent() {
  const user = await getCurrentUser();

  return (
    <main className="auth-page">
      <section className="auth-card access-card">
        <span className="access-icon" aria-hidden="true">!</span>
        <div className="eyebrow">AKSES TERBATAS</div>
        <h1>Akses tidak tersedia</h1>
        <p>
          {user?.role
            ? `Role ${roleLabels[user.role]} tidak memiliki izin untuk membuka halaman tersebut.`
            : "Akun ini belum memiliki role yang valid. Hubungi Owner untuk mengatur akses."}
        </p>
        <div className="access-actions">
          {user?.role && <Link className="primary-button" href="/dashboard">Kembali ke dashboard</Link>}
          <LogoutButton className="outline-button">Keluar</LogoutButton>
        </div>
      </section>
    </main>
  );
}
