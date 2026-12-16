"use client";

import Link from "next/link";
import { Icon } from "./Icon";
import { SalesTable } from "./PosTables";
import { rupiah, usePos } from "./PosProvider";
import { roleLabels, type AppRole } from "@/utils/roles";

export function DashboardPage({ role, displayName }: { role: AppRole; displayName: string }) {
  const { products, sales } = usePos();
  const availableProducts = products.filter((product) => product.active);
  const lowStock = availableProducts.filter((product) => product.stock <= 5).length;
  const revenue = sales.reduce((sum, sale) => sum + sale.total, 0);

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
          <div className="chart-legend"><span><i className="legend-dot" /> Penjualan</span><span className="chart-total">{rupiah(revenue)} <small>total periode</small></span></div>
          <div className="chart-wrap"><div className="chart-y-labels"><span>Rp 800k</span><span>Rp 600k</span><span>Rp 400k</span><span>Rp 200k</span><span>Rp 0</span></div><svg className="sales-chart" viewBox="0 0 700 190" preserveAspectRatio="none" role="img" aria-label="Grafik penjualan tujuh hari terakhir"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#0d8067" stopOpacity=".17" /><stop offset="100%" stopColor="#0d8067" stopOpacity="0" /></linearGradient></defs><path className="chart-gridline" d="M0 15H700M0 55H700M0 95H700M0 135H700M0 175H700" /><path fill="url(#chartFill)" d="M0 125 C40 116 52 132 96 107 S150 111 195 82 S247 100 294 66 S350 76 392 52 S440 74 490 40 S548 56 590 28 S648 48 700 17 V190 H0Z" /><path className="chart-line" d="M0 125 C40 116 52 132 96 107 S150 111 195 82 S247 100 294 66 S350 76 392 52 S440 74 490 40 S548 56 590 28 S648 48 700 17" /><circle className="chart-point" cx="700" cy="17" r="5" /></svg></div>
          <div className="chart-days"><span>10 Des</span><span>11 Des</span><span>12 Des</span><span>13 Des</span><span>14 Des</span><span>15 Des</span><span>16 Des</span></div>
        </section>
        <section className="panel best-panel"><div className="panel-heading"><div><h2>Produk terlaris</h2><p>Paling banyak dipesan hari ini.</p></div><button className="more-button" aria-label="Lihat lainnya">···</button></div>
          <div className="best-list">{[...products].sort((a, b) => b.stock - a.stock).slice(0, 4).map((product, index) => <div className="best-item" key={product.id}><span className={`product-thumb ${product.color}`}>{product.emoji}</span><span className="best-name"><strong>{product.name}</strong><small>{product.category}</small></span><span className="best-quantity">{[32, 24, 18, 12][index]} <small>terjual</small></span></div>)}</div>
          <Link className="panel-link" href="/laporan">Lihat semua laporan <Icon name="arrow" size={15} /></Link>
        </section>
      </div>
      <section className="panel recent-panel"><div className="panel-heading"><div><h2>Transaksi terbaru</h2><p>Aktivitas penjualan di tokomu.</p></div><Link className="panel-link" href="/transaksi">Lihat semua <Icon name="arrow" size={15} /></Link></div><SalesTable sales={sales.slice(0, 4)} /></section>
    </>
  );
}
