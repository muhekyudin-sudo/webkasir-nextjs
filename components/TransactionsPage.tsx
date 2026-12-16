"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { SalesTable } from "./PosTables";
import { usePos } from "./PosProvider";
import type { AppRole } from "@/utils/roles";

export function TransactionsPage({ role }: { role: AppRole }) {
  const { sales, setNotice, deleteSales } = usePos();
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const canDeleteTransactions = role === "owner" || role === "admin";
  const filteredSales = sales.filter((sale) => sale.id.toLowerCase().includes(search.toLowerCase()));
  const allVisibleSelected =
    filteredSales.length > 0 && filteredSales.every((sale) => selectedIds.has(sale.id));

  const toggleVisibleSelection = () => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (allVisibleSelected) {
        filteredSales.forEach((sale) => next.delete(sale.id));
      } else {
        filteredSales.forEach((sale) => next.add(sale.id));
      }
      return next;
    });
  };

  const toggleSaleSelection = (saleId: string) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(saleId)) next.delete(saleId);
      else next.add(saleId);
      return next;
    });
  };

  const confirmDelete = () => {
    const idsToDelete = [...selectedIds].filter((id) => sales.some((sale) => sale.id === id));
    if (!idsToDelete.length) {
      setSelectedIds(new Set());
      setShowDeleteConfirmation(false);
      return;
    }

    deleteSales(idsToDelete);
    setSelectedIds(new Set());
    setShowDeleteConfirmation(false);
  };

  return (
    <section className="management-page">
      <div className="page-heading"><div><div className="eyebrow">RIWAYAT</div><h1>Transaksi</h1><p>Semua aktivitas penjualan tokomu.</p></div><button className="outline-button" onClick={() => setNotice("Ekspor CSV siap setelah data transaksi tersambung.")}><Icon name="download" size={16} /> Ekspor</button></div>
      <div className="panel table-panel">
        <div className="table-toolbar">
          <label className="search-field"><Icon name="search" size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari nomor invoice..." /></label>
          {canDeleteTransactions && (
            <>
              <button className="selection-button" onClick={toggleVisibleSelection} disabled={!filteredSales.length}>
                {allVisibleSelected ? "Lepas pilihan" : "Pilih semua"}
              </button>
              {selectedIds.size > 0 && (
                <>
                  <span className="selected-count" aria-live="polite">{selectedIds.size} dipilih</span>
                  <button className="selection-button" onClick={() => setSelectedIds(new Set())}>Batalkan</button>
                </>
              )}
            </>
          )}
          <button className="filter-button"><Icon name="calendar" size={16} /> Semua tanggal <Icon name="down" size={14} /></button>
        </div>
        {canDeleteTransactions && (
          <div className="transaction-actions">
            <span>Pilih transaksi yang ingin dihapus. Pilih semua mengikuti hasil pencarian.</span>
            <button className="danger-button" onClick={() => setShowDeleteConfirmation(true)} disabled={!selectedIds.size}>
              Hapus dipilih ({selectedIds.size})
            </button>
          </div>
        )}
        <SalesTable
          sales={filteredSales}
          showCustomer
          selectable={canDeleteTransactions}
          selectedIds={selectedIds}
          onToggleSale={toggleSaleSelection}
        />
      </div>
      {showDeleteConfirmation && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowDeleteConfirmation(false);
        }}>
          <section className="modal" role="dialog" aria-modal="true" aria-labelledby="delete-transactions-title" aria-describedby="delete-transactions-description">
            <div className="modal-heading">
              <div><h2 id="delete-transactions-title">Hapus riwayat transaksi?</h2><p>Tindakan ini tidak dapat dibatalkan.</p></div>
              <button className="modal-close" aria-label="Tutup" onClick={() => setShowDeleteConfirmation(false)}><Icon name="close" /></button>
            </div>
            <p className="delete-warning" id="delete-transactions-description">
              {selectedIds.size} transaksi akan dihapus permanen dari perangkat ini. Jumlah transaksi dan pendapatan pada dashboard serta laporan juga akan berubah. Catatan perubahan stok tidak ikut dihapus.
            </p>
            <div className="modal-actions">
              <button className="outline-button" onClick={() => setShowDeleteConfirmation(false)}>Batal</button>
              <button className="danger-button" onClick={confirmDelete}>Hapus permanen</button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
