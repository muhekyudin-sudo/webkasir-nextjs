"use client";

import { useState, type ReactNode } from "react";
import { AppHeader } from "./AppHeader";
import { Icon } from "./Icon";
import { Sidebar } from "./Sidebar";
import { usePos } from "./PosProvider";
import type { UserIdentity } from "@/utils/roles";

export function AppShell({ children, user }: { children: ReactNode; user: UserIdentity }) {
  const [mobileNav, setMobileNav] = useState(false);
  const { notice, setNotice } = usePos();

  return (
    <main className="app-shell">
      <Sidebar user={user} open={mobileNav} onNavigate={() => setMobileNav(false)} />
      <section className="main-area">
        <AppHeader displayName={user.displayName} onMenuClick={() => setMobileNav((open) => !open)} />
        <div className="page-content">{children}</div>
        <footer className="page-footer"><span>© 2026 Saku Kasir</span><span><i /> Sistem berjalan normal <b>·</b> Data demo tersimpan di perangkat ini</span></footer>
      </section>
      {mobileNav && <button className="nav-backdrop" aria-label="Tutup menu" onClick={() => setMobileNav(false)} />}
      {notice && <div className="toast"><span className="toast-check"><Icon name="check" size={14} /></span>{notice}<button onClick={() => setNotice("")} aria-label="Tutup pemberitahuan"><Icon name="close" size={15} /></button></div>}
    </main>
  );
}
