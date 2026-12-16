"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { StockMovementHistory } from "./PosTables";
import { usePos, type Product } from "./PosProvider";

export function InventoryPage() {
  const { products, stockMovements, adjustStock } = usePos();
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState("");
  const [mode, setMode] = useState<"add" | "subtract">("add");
  const [reason, setReason] = useState("");
  const availableProducts = products.filter((product) => product.active);
  const lowStock = availableProducts.filter((product) => product.stock <= 5).length;

  const submitAdjustment = () => {
    if (!selectedProduct) return;
    if (adjustStock(selectedProduct, Number(quantity), mode, reason)) {
      setSelectedProduct(null);
      setQuantity("");
      setReason("");
      setMode("add");
    }
  };

  return (
    <section className="management-page">
      <div className="page-heading"><div><div className="eyebrow">OPERASIONAL</div><h1>Persediaan</h1><p>Pantau ketersediaan dan lakukan penyesuaian stok.</p></div><span className="inventory-alert"><span /> {lowStock} produk perlu restock</span></div>
      <div className="inventory-cards"><div className="panel inventory-stat"><span className="stat-icon mint"><Icon name="box" /></span><div><small>Total produk</small><strong>{availableProducts.length}</strong></div></div><div className="panel inventory-stat"><span className="stat-icon yellow"><Icon name="stock" /></span><div><small>Stok menipis</small><strong>{lowStock}</strong></div></div><div className="panel inventory-stat"><span className="stat-icon lilac"><Icon name="chart" /></span><div><small>Total unit tersedia</small><strong>{availableProducts.reduce((sum, item) => sum + item.stock, 0)}</strong></div></div></div>
      <div className="panel table-panel"><div className="panel-heading inventory-title"><div><h2>Stok produk</h2><p>Penyesuaian stok wajib disertai alasan.</p></div><label className="search-field inventory-search"><Icon name="search" size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari produk..." /></label></div><table className="data-table"><thead><tr><th>PRODUK</th><th>KATEGORI</th><th>STOK TERSEDIA</th><th>STATUS STOK</th><th /></tr></thead><tbody>{availableProducts.filter((item) => item.name.toLowerCase().includes(search.toLowerCase())).map((product) => <tr key={product.id}><td><div className="table-product"><span className={`cart-thumb ${product.color}`}>{product.emoji}</span><strong>{product.name}</strong></div></td><td>{product.category}</td><td className="table-price">{product.stock} pcs</td><td><span className={`status-pill ${product.stock <= 5 ? "status-low" : "status-active"}`}><i />{product.stock <= 5 ? "Stok menipis" : "Tersedia"}</span></td><td><button className="small-outline-button" onClick={() => setSelectedProduct(product)}><Icon name="plus" size={14} /> Sesuaikan</button></td></tr>)}</tbody></table></div>
      <StockMovementHistory movements={stockMovements} />

      {selectedProduct && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null); }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="stock-form-title"><div className="modal-heading"><div><span className="modal-icon"><Icon name="stock" /></span><h2 id="stock-form-title">Sesuaikan stok</h2><p>{selectedProduct.name} · Stok saat ini {selectedProduct.stock}</p></div><button className="modal-close" aria-label="Tutup" onClick={() => setSelectedProduct(null)}><Icon name="close" /></button></div><label className="form-label" htmlFor="stock-change">Jumlah unit</label><div className="stock-adjust-row"><div className="stock-mode"><button className={mode === "add" ? "selected" : ""} onClick={() => setMode("add")}>Tambah</button><button className={mode === "subtract" ? "selected" : ""} onClick={() => setMode("subtract")}>Kurangi</button></div><span className={mode === "add" ? "adjust-positive" : "adjust-negative"}>{mode === "add" ? "+" : "−"} unit</span></div><input className="form-input" id="stock-change" type="number" min="1" max={mode === "subtract" ? selectedProduct.stock : undefined} value={quantity} onChange={(event) => setQuantity(event.target.value)} placeholder="Masukkan jumlah" /><label className="form-label" htmlFor="stock-reason">Alasan penyesuaian</label><textarea className="form-input reason-input" id="stock-reason" value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Contoh: Restock dari supplier" /><button className="primary-button modal-submit" onClick={submitAdjustment}><Icon name="check" size={17} /> Simpan penyesuaian</button></section></div>}
    </section>
  );
}
