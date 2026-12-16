"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { usePos, rupiah, type Category, type PaymentMethod } from "./PosProvider";

export function CashierPage() {
  const { products, cart, setCart, updateQuantity, completeSale, paymentMethod, setPaymentMethod, paid, setPaid, discount, setDiscount } = usePos();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("Semua");
  const [showPayment, setShowPayment] = useState(false);

  const availableProducts = products.filter((product) => product.active);
  const filteredProducts = availableProducts.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "Semua" || product.category === category),
  );
  const cartItems = Object.entries(cart)
    .map(([id, quantity]) => ({ product: products.find((item) => item.id === Number(id)), quantity }))
    .filter((entry): entry is { product: (typeof products)[number]; quantity: number } => Boolean(entry.product && entry.quantity > 0));
  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = Math.min(subtotal, Math.max(0, Number(discount) || 0));
  const total = subtotal - discountAmount;

  const submitPayment = () => {
    const result = completeSale(paymentMethod, paid, discount);
    if (!result.ok) return;
    setPaid("");
    setDiscount("");
    setShowPayment(false);
  };

  return (
    <>
      <div className="page-heading"><div><div className="eyebrow">POINT OF SALE</div><h1>Mulai transaksi</h1><p>Pilih produk dan tambahkan ke keranjang.</p></div><div className="pos-open-badge"><span /> Kasir aktif</div></div>
      <div className="pos-layout">
        <section className="panel catalog-panel"><div className="catalog-tools"><label className="search-field"><Icon name="search" size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari nama produk..." /><kbd>⌘ K</kbd></label><button className="filter-button"><Icon name="filter" size={17} /> Filter</button></div>
          <div className="category-pills">{(["Semua", "Minuman", "Makanan", "Snack", "Lainnya"] as Category[]).map((item) => <button key={item} className={category === item ? "selected" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>
          <div className="catalog-heading"><h2>Semua produk <span>{filteredProducts.length}</span></h2><button className="sort-button">Terpopuler <Icon name="down" size={14} /></button></div>
          <div className="product-grid">{filteredProducts.map((product) => <button className="product-card" key={product.id} onClick={() => updateQuantity(product.id, 1)} disabled={product.stock === 0}><span className={`product-visual ${product.color}`}><span>{product.emoji}</span>{product.stock <= 5 && <i className="low-stock-tag">Sisa {product.stock}</i>}</span><span className="product-card-info"><strong>{product.name}</strong><small>{product.category} · Stok {product.stock}</small><b>{rupiah(product.price)}</b></span><span className="add-product"><Icon name="plus" size={17} /></span></button>)}</div>
        </section>
        <aside className="panel cart-panel"><div className="cart-heading"><div><h2>Keranjang</h2><p>{cartItems.reduce((sum, item) => sum + item.quantity, 0)} item dipilih</p></div><button className="clear-cart" onClick={() => setCart({})} disabled={!cartItems.length}>Kosongkan</button></div>
          <div className="cart-items">{cartItems.length ? cartItems.map(({ product, quantity }) => <div className="cart-item" key={product.id}><span className={`cart-thumb ${product.color}`}>{product.emoji}</span><span className="cart-product"><strong>{product.name}</strong><small>{rupiah(product.price)}</small></span><div className="quantity-control"><button aria-label={`Kurangi ${product.name}`} onClick={() => updateQuantity(product.id, -1)}><Icon name="minus" size={13} /></button><span>{quantity}</span><button aria-label={`Tambah ${product.name}`} onClick={() => updateQuantity(product.id, 1)}><Icon name="plus" size={13} /></button></div><strong className="item-total">{rupiah(product.price * quantity)}</strong></div>) : <div className="empty-cart"><span>🛍️</span><strong>Keranjang masih kosong</strong><small>Pilih produk untuk memulai transaksi.</small></div>}</div>
          <div className="cart-summary"><div className="discount-field"><label htmlFor="discount">Diskon transaksi</label><div><span>Rp</span><input id="discount" type="number" min="0" max={subtotal} value={discount} onChange={(event) => setDiscount(event.target.value)} placeholder="0" /></div></div><div className="summary-row"><span>Subtotal</span><strong>{rupiah(subtotal)}</strong></div><div className="summary-row"><span>Diskon</span><strong className="discount-value">− {rupiah(discountAmount)}</strong></div><div className="summary-total"><span>Total pembayaran</span><strong>{rupiah(total)}</strong></div><button className="primary-button checkout-button" disabled={!cartItems.length} onClick={() => setShowPayment(true)}>Lanjut pembayaran <Icon name="arrow" size={17} /></button><div className="secure-note"><Icon name="check" size={13} /> Transaksi aman dan tercatat otomatis</div></div>
        </aside>
      </div>

      {showPayment && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowPayment(false); }}><section className="modal payment-modal" role="dialog" aria-modal="true" aria-labelledby="payment-title"><div className="modal-heading"><div><span className="modal-icon"><Icon name="receipt" /></span><h2 id="payment-title">Pembayaran</h2><p>Periksa total sebelum menyelesaikan transaksi.</p></div><button className="modal-close" aria-label="Tutup" onClick={() => setShowPayment(false)}><Icon name="close" /></button></div><div className="payment-total"><span>Total yang harus dibayar</span><strong>{rupiah(total)}</strong></div><label className="form-label">Metode pembayaran</label><div className="payment-methods">{(["Tunai", "Transfer", "QRIS"] as PaymentMethod[]).map((method) => <button key={method} className={paymentMethod === method ? "method-selected" : ""} onClick={() => setPaymentMethod(method)}><span>{method === "Tunai" ? "💵" : method === "Transfer" ? "🏦" : "▦"}</span>{method}<i>{paymentMethod === method ? <Icon name="check" size={13} /> : null}</i></button>)}</div>{paymentMethod === "Tunai" ? <><label className="form-label" htmlFor="payment-amount">Nominal diterima</label><div className="money-input"><span>Rp</span><input id="payment-amount" type="number" min={total} value={paid} onChange={(event) => setPaid(event.target.value)} placeholder="Masukkan nominal" autoFocus /></div><div className="quick-amounts">{[total, Math.ceil(total / 50000) * 50000, Math.ceil(total / 100000) * 100000].filter((value, index, list) => value > 0 && list.indexOf(value) === index).map((value) => <button key={value} onClick={() => setPaid(String(value))}>{rupiah(value)}</button>)}</div><div className="change-row"><span>Kembalian</span><strong>{rupiah(Math.max(0, (Number(paid) || 0) - total))}</strong></div></> : <div className="manual-payment-note"><Icon name="clock" size={17} /><span>Konfirmasi pembayaran {paymentMethod} dilakukan manual oleh kasir.</span></div>}<button className="primary-button modal-submit" onClick={submitPayment}><Icon name="check" size={17} /> Selesaikan transaksi</button><p className="modal-footnote">Dengan melanjutkan, transaksi akan dicatat sebagai pembayaran berhasil.</p></section></div>}
    </>
  );
}
