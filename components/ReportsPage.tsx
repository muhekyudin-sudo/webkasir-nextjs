"use client";

import { Icon } from "./Icon";
import { usePos, rupiah, type PaymentMethod } from "./PosProvider";
import { SalesChart } from "./SalesChart";

export function ReportsPage() {
  const { sales } = usePos();
  const revenue = sales.reduce((sum, sale) => sum + sale.total, 0);
  const grossProfit = sales.reduce((sum, sale) => sum + (sale.grossProfit ?? 0), 0);
  const hasRecordedHpp = sales.some((sale) => typeof sale.grossProfit === "number");

  return (
    <section className="management-page">
      <div className="page-heading"><div><div className="eyebrow">ANALITIK</div><h1>Laporan penjualan</h1><p>Ringkasan performa usaha dari transaksi tercatat.</p></div><button className="date-filter"><Icon name="calendar" size={16} /> 7 hari terakhir <Icon name="down" size={15} /></button></div>
      <div className="stat-grid report-stats">
        <article className="stat-card"><div className="stat-top"><span>Total pendapatan</span><span className="stat-icon mint"><Icon name="chart" /></span></div><strong>{rupiah(revenue)}</strong><div className="stat-foot"><span className="neutral-trend">Dari transaksi tersimpan</span></div></article>
        <article className="stat-card"><div className="stat-top"><span>Jumlah transaksi</span><span className="stat-icon lilac"><Icon name="receipt" /></span></div><strong>{sales.length}</strong><div className="stat-foot"><span className="neutral-trend">Transaksi selesai</span></div></article>
        <article className="stat-card"><div className="stat-top"><span>Rata-rata transaksi</span><span className="stat-icon peach"><Icon name="chart" /></span></div><strong>{rupiah(sales.length ? Math.round(revenue / sales.length) : 0)}</strong><div className="stat-foot"><span className="neutral-trend">Nilai per transaksi</span></div></article>
        <article className="stat-card"><div className="stat-top"><span>Estimasi laba kotor</span><span className="stat-icon yellow"><Icon name="chart" /></span></div><strong>{hasRecordedHpp ? rupiah(grossProfit) : "Belum ada data"}</strong><div className="stat-foot"><span className="neutral-trend">Dihitung dari HPP produk yang tercatat</span></div></article>
      </div>
      <div className="dashboard-grid report-grid">
        <section className="panel sales-panel">
          <div className="panel-heading"><div><h2>Penjualan per hari</h2><p>Visualisasi pendapatan selama 7 hari terakhir.</p></div><button className="select-button">Minggu ini <Icon name="down" size={15} /></button></div>
          <SalesChart sales={sales} chartClassName="report-chart" />
        </section>
        <section className="panel best-panel">
          <div className="panel-heading"><div><h2>Metode pembayaran</h2><p>Ringkasan cara pelanggan membayar.</p></div></div>
          {(["Tunai", "QRIS", "Transfer"] as PaymentMethod[]).map((method) => {
            const count = sales.filter((sale) => sale.method === method).length;
            const percent = sales.length ? Math.round(count / sales.length * 100) : 0;
            return <div className="payment-breakdown" key={method}><div><span>{method}</span><strong>{percent}%</strong></div><div className="progress-track"><i style={{ width: `${percent}%` }} /></div></div>;
          })}
        </section>
      </div>
    </section>
  );
}
