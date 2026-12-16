"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";

const routeNames: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/kasir": "Kasir",
  "/produk": "Produk",
  "/persediaan": "Persediaan",
  "/transaksi": "Transaksi",
  "/laporan": "Laporan",
};

export function AppHeader({ onMenuClick, displayName }: { onMenuClick: () => void; displayName: string }) {
  const pathname = usePathname();
  const [currentDate, setCurrentDate] = useState("");
  const initials = displayName.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setCurrentDate(new Date().toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }));
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <header className="topbar">
      <button className="mobile-menu" aria-label="Buka menu" onClick={onMenuClick}><Icon name="menu" /></button>
      <div className="breadcrumb">Workspace <span>/</span> <strong>{routeNames[pathname] ?? "Dashboard"}</strong></div>
      <div className="topbar-actions"><span className="current-date"><Icon name="calendar" size={16} /> {currentDate}</span><button className="icon-button notification-button" aria-label="Notifikasi"><Icon name="bell" /><i /></button><span className="topbar-avatar" aria-label={displayName}>{initials}</span></div>
    </header>
  );
}
