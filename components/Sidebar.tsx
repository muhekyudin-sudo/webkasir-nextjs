"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePos } from "./PosProvider";
import { Icon } from "./Icon";
import { LogoutButton } from "./LogoutButton";
import { getRoleNavigation, roleLabels, type UserIdentity } from "@/utils/roles";

const items = [
  { label: "Dashboard", href: "/dashboard", icon: "grid" },
  { label: "Kasir", href: "/kasir", icon: "cart" },
  { label: "Produk", href: "/produk", icon: "box" },
  { label: "Persediaan", href: "/persediaan", icon: "stock" },
  { label: "Transaksi", href: "/transaksi", icon: "receipt" },
  { label: "Laporan", href: "/laporan", icon: "chart" },
];

export function Sidebar({ open, onNavigate, user }: { open: boolean; onNavigate: () => void; user: UserIdentity }) {
  const pathname = usePathname();
  const { products } = usePos();
  const lowStock = products.filter((product) => product.active && product.stock <= 5).length;
  const allowedRoutes = getRoleNavigation(user.role);
  const initials = user.displayName.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

  return (
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <Link className="brand" href="/dashboard" onClick={onNavigate}>
        <span className="brand-mark">s<span>.</span></span>
        <span className="brand-name">saku<span>kasir</span></span>
      </Link>
      <div className="workspace-label">WORKSPACE</div>
      <button className="store-switcher">
        <span className="store-avatar">K</span>
        <span className="store-info"><strong>Kedai Kopi Senja</strong><small>Cabang utama</small></span>
        <Icon name="down" size={16} />
      </button>
      <div className="nav-caption">MENU UTAMA</div>
      <nav className="side-nav" aria-label="Navigasi utama">
        {items.filter((item) => allowedRoutes.includes(item.href)).map((item) => (
          <Link
            key={item.href}
            className={`nav-item ${pathname === item.href ? "active" : ""}`}
            href={item.href}
            onClick={onNavigate}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            <Icon name={item.icon} /><span>{item.label}</span>
            {item.label === "Persediaan" && lowStock > 0 && <span className="nav-count">{lowStock}</span>}
            {item.label === "Kasir" && <span className="nav-shortcut">⌘1</span>}
          </Link>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="help-card"><div className="help-icon">✳</div><strong>Butuh bantuan?</strong><p>Tim kami siap membantu operasionalmu.</p><a href="https://wa.me/6281615626252" target="_blank" rel="noopener noreferrer" onClick={onNavigate}>Hubungi support <Icon name="arrow" size={14} /></a></div>
        <LogoutButton className="profile-button"><span className="profile-avatar">{initials}</span><span className="profile-info"><strong>{user.displayName}</strong><small>{roleLabels[user.role]}</small></span><Icon name="logout" size={16} /></LogoutButton>
      </div>
    </aside>
  );
}
