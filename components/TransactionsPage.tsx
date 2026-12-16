"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { SalesTable } from "./PosTables";
import { usePos } from "./PosProvider";

export function TransactionsPage() {
  const { sales, setNotice } = usePos();
  const [search, setSearch] = useState("");

  return (
    <section className="management-page">
      <div className="page-heading"><div><div className="eyebrow">RIWAYAT</div><h1>Transaksi</h1><p>Semua aktivitas penjualan tokomu.</p></div><button className="outline-button" onClick={() => setNotice("Ekspor CSV siap setelah data transaksi tersambung.")}><Icon name="download" size={16} /> Ekspor</button></div>
      <div className="panel table-panel"><div className="table-toolbar"><label className="search-field"><Icon name="search" size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari nomor invoice..." /></label><button className="filter-button"><Icon name="calendar" size={16} /> Semua tanggal <Icon name="down" size={14} /></button></div><SalesTable sales={sales.filter((sale) => sale.id.toLowerCase().includes(search.toLowerCase()))} showCustomer /></div>
    </section>
  );
}
