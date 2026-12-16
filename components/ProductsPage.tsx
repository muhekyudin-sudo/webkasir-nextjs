"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { usePos, rupiah, type ProductCategory } from "./PosProvider";
import type { AppRole } from "@/utils/roles";

export function ProductsPage({ role }: { role: AppRole }) {
  const { products, addProduct, toggleProduct } = usePos();
  const canManageProducts = role !== "cashier";
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState<ProductCategory>("Minuman");

  const submitProduct = () => {
    if (addProduct(name, category, Number(price))) {
      setName("");
      setPrice("");
      setShowForm(false);
    }
  };

  return (
    <section className="management-page">
      <div className="page-heading"><div><div className="eyebrow">KATALOG</div><h1>Produk</h1><p>{canManageProducts ? "Kelola produk dan informasi harga tokomu." : "Lihat katalog produk dan informasi harga."}</p></div>{canManageProducts && <button className="primary-button" onClick={() => setShowForm(true)}><Icon name="plus" size={17} /> Tambah produk</button>}</div>
      <div className="panel table-panel"><div className="table-toolbar"><label className="search-field"><Icon name="search" size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari produk..." /></label><button className="filter-button"><Icon name="filter" size={17} /> Kategori</button></div><table className="data-table"><thead><tr><th>PRODUK</th><th>KATEGORI</th><th>HARGA JUAL</th><th>STOK</th><th>STATUS</th>{canManageProducts && <th />}</tr></thead><tbody>{products.filter((item) => item.name.toLowerCase().includes(search.toLowerCase())).map((product) => <tr key={product.id}><td><div className="table-product"><span className={`cart-thumb ${product.color}`}>{product.emoji}</span><strong>{product.name}</strong></div></td><td>{product.category}</td><td className="table-price">{rupiah(product.price)}</td><td>{product.stock} pcs</td><td><span className={`status-pill ${product.active ? "status-active" : "status-inactive"}`}><i />{product.active ? "Aktif" : "Nonaktif"}</span></td>{canManageProducts && <td><button className="row-action" title={product.active ? "Nonaktifkan produk" : "Aktifkan produk"} onClick={() => toggleProduct(product.id)}><Icon name="edit" size={16} /></button></td>}</tr>)}</tbody></table></div>

      {canManageProducts && showForm && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowForm(false); }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="product-form-title"><div className="modal-heading"><div><span className="modal-icon"><Icon name="box" /></span><h2 id="product-form-title">Tambah produk</h2><p>Lengkapi informasi produk baru.</p></div><button className="modal-close" aria-label="Tutup" onClick={() => setShowForm(false)}><Icon name="close" /></button></div><label className="form-label" htmlFor="product-name">Nama produk</label><input className="form-input" id="product-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Contoh: Es Kopi Susu" /><label className="form-label" htmlFor="product-category">Kategori</label><select className="form-input" id="product-category" value={category} onChange={(event) => setCategory(event.target.value as ProductCategory)}><option>Minuman</option><option>Makanan</option><option>Snack</option><option>Lainnya</option></select><label className="form-label" htmlFor="product-price">Harga jual</label><div className="money-input"><span>Rp</span><input id="product-price" type="number" min="1" value={price} onChange={(event) => setPrice(event.target.value)} placeholder="0" /></div><button className="primary-button modal-submit" onClick={submitProduct}><Icon name="plus" size={17} /> Simpan produk</button></section></div>}
    </section>
  );
}
