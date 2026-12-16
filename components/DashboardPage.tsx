"use client";

import Link from "next/link";
import { Icon } from "./Icon";
import { SalesTable } from "./PosTables";
import { SalesChart } from "./SalesChart";
import { rupiah, usePos } from "./PosProvider";
import { roleLabels, type AppRole } from "@/utils/roles";

export function DashboardPage({ role, displayName }: { role: AppRole; displayName: string }) {
  const { products, sales, stockMovements } = usePos();
  const availableProducts = products.filter((product) => product.active);
  const lowStock = availableProducts.filter((product) => product.stock <= 5).length;
  const revenue = sales.reduce((sum, sale) => sum + sale.total, 0);
  const saleIds = new Set(sales.map((sale) => sale.id));
  const soldQuantities = new Map<string, number>();
  stockMovements.forEach((movement) => {
    if (movement.quantity >= 0 || !movement.reason.startsWith("Penjualan ")) return;
    const saleId = movement.reason.slice("Penjualan ".length);
    if (!saleIds.has(saleId)) return;
    soldQuantities.set(movement.product, (soldQuantities.get(movement.product) ?? 0) + Math.abs(movement.quantity));
  });
  const bestSellers = [...soldQuantities]
    .map(([name, quantity]) => ({ name, quantity, product: products.find((item) => item.name === name) }))
    .sort((left, right) => right.quantity - left.quantity)
    .slice(0, 4);

  if (role === "cashier") {
    return (
      <>
        <div className="page-heading"><div><div className="eyebrow">{roleLabels[role].toUpperCase()}</div><h1>Halo, {displayName}</h1><p>Ringkasan aktivitas kasir hari ini.</p></div><Link className="primary-button" href="/kasir"><Icon name="plus" size={17} /> Buka kasir</Link></div>
        <div className="stat-grid">
          <article className="stat-card"><div className="stat-top"><span>Total penjualan</span><span className="stat-icon mint"><Icon name="chart" /></span></div><strong>{rupiah(revenue)}</strong><div className="stat-foot"><span className="stat-note">hari ini</span></div></article>
          <article className="stat-card"><div className="stat-top"><span>Transaksi</span><span className="stat-icon lilac"><Icon name="receipt" /></span></div><strong>{sales.length}</strong><div className="stat-foot"><span className="stat-note">hari ini</span></div></article>
          <article className="stat-card"><div className="stat-top"><span>Produk tersedia</span><span className="stat-icon peach"><Icon name="box" /></span></div><strong>{availableProducts.length}</strong><div className="stat-foot"><span className="stat-note">di katalog</span></div></article>
        </div>
        <section className="panel recent-panel"><div className="panel-heading"><div><h2>Transaksi terbaru</h2><p>Aktivitas penjualan di tokomu.</p></div><Link className="panel-link" href="/transaksi">Lihat semua <Icon name="arrow" size={15} /></Link></div><SalesTable sales={sales.slice(0, 4)} /></section>
      </>
    );
  }

  return (
    <>
      <div className="page-heading"><div><div className="eyebrow">{roleLabels[role].toUpperCase()} · OVERVIEW</div><h1>Selamat datang, {displayName} <span>✦</span></h1><p>Ini ringkasan performa tokomu hari ini.</p></div><button className="date-filter"><Icon name="calendar" size={16} /> Hari ini <Icon name="down" size={15} /></button></div>
      <div className="stat-grid">
        <article className="stat-card"><div className="stat-top"><span>Total penjualan</span><span className="stat-icon mint"><Icon name="chart" /></span></div><strong>{rupiah(revenue)}</strong><div className="stat-foot"><span className="trend">↗ 12,8%</span><span>dari kemarin</span><span className="stat-note">hari ini</span></div></article>
        <article className="stat-card"><div className="stat-top"><span>Transaksi</span><span className="stat-icon lilac"><Icon name="receipt" /></span></div><strong>{sales.length}</strong><div className="stat-foot"><span className="trend">↗ 8,2%</span><span>dari kemarin</span><span className="stat-note">hari ini</span></div></article>
        <article className="stat-card"><div className="stat-top"><span>Produk aktif</span><span className="stat-icon peach"><Icon name="box" /></span></div><strong>{availableProducts.length}</strong><div className="stat-foot"><span className="neutral-trend">Semua tersedia</span><span className="stat-note">di katalog</span></div></article>
        <article className="stat-card"><div className="stat-top"><span>Stok menipis</span><span className="stat-icon yellow"><Icon name="stock" /></span></div><strong>{lowStock} <small>produk</small></strong><div className="stat-foot"><Link className="text-link" href="/persediaan">Periksa stok <Icon name="arrow" size={14} /></Link><span className="stat-note">perlu restock</span></div></article>
      </div>

      <div className="dashboard-grid">
        <section className="panel sales-panel"><div className="panel-heading"><div><h2>Ringkasan penjualan</h2><p>Pantau omzet tokomu dari waktu ke waktu.</p></div><button className="select-button">7 hari terakhir <Icon name="down" size={15} /></button></div>
          <SalesChart sales={sales} showPeriodTotal />
        </section>
        <section className="panel best-panel"><div className="panel-heading"><div><h2>Produk terlaris</h2><p>Paling banyak terjual dari transaksi tersimpan.</p></div></div>
          {bestSellers.length ? (
            <div className="best-list">{bestSellers.map(({ name, quantity, product }) => <div className="best-item" key={name}><span className={`product-thumb ${product?.color ?? "green"}`}>{product?.emoji ?? "📦"}</span><span className="best-name"><strong>{name}</strong><small>{product?.category ?? "Produk"}</small></span><span className="best-quantity">{quantity} <small>terjual</small></span></div>)}</div>
          ) : <div className="best-empty">Belum ada data produk terjual.</div>}
          <Link className="panel-link" href="/laporan">Lihat semua laporan <Icon name="arrow" size={15} /></Link>
        </section>
      </div>
      <section className="panel recent-panel"><div className="panel-heading"><div><h2>Transaksi terbaru</h2><p>Aktivitas penjualan di tokomu.</p></div><Link className="panel-link" href="/transaksi">Lihat semua <Icon name="arrow" size={15} /></Link></div><SalesTable sales={sales.slice(0, 4)} /></section>
    </>
  );
}
