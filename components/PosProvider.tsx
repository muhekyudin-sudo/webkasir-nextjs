"use client";

import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";

export type Category = "Semua" | "Minuman" | "Makanan" | "Snack" | "Lainnya";
export type ProductCategory = Exclude<Category, "Semua">;
export type PaymentMethod = "Tunai" | "Transfer" | "QRIS";

export type Product = {
  id: number;
  name: string;
  category: ProductCategory;
  price: number;
  cost: number;
  stock: number;
  color: string;
  emoji: string;
  active: boolean;
};

export type Sale = {
  id: string;
  date: string;
  createdAt?: string;
  customer: string;
  items: number;
  total: number;
  method: PaymentMethod;
  status: "Selesai";
  grossProfit?: number;
};

export type StockMovement = {
  id: number;
  product: string;
  quantity: number;
  reason: string;
  date: string;
};

const initialProducts: Product[] = [
  { id: 1, name: "Kopi Susu Gula Aren", category: "Minuman", price: 18000, cost: 9000, stock: 24, color: "sand", emoji: "☕", active: true },
  { id: 2, name: "Matcha Latte", category: "Minuman", price: 22000, cost: 12000, stock: 18, color: "green", emoji: "🍵", active: true },
  { id: 3, name: "Croissant Butter", category: "Makanan", price: 16000, cost: 8000, stock: 12, color: "peach", emoji: "🥐", active: true },
  { id: 4, name: "Iced Americano", category: "Minuman", price: 15000, cost: 6500, stock: 32, color: "brown", emoji: "🧋", active: true },
  { id: 5, name: "Roti Cokelat", category: "Makanan", price: 12000, cost: 5500, stock: 8, color: "pink", emoji: "🍞", active: true },
  { id: 6, name: "Lemon Tea", category: "Minuman", price: 14000, cost: 6000, stock: 21, color: "yellow", emoji: "🍋", active: true },
  { id: 7, name: "Kentang Goreng", category: "Snack", price: 17000, cost: 7500, stock: 15, color: "orange", emoji: "🍟", active: true },
  { id: 8, name: "Cookies Cokelat", category: "Snack", price: 10000, cost: 4000, stock: 3, color: "brown", emoji: "🍪", active: true },
];

const initialSales: Sale[] = [
  { id: "INV-20261216-008", date: "09:28", customer: "Pelanggan umum", items: 2, total: 40000, method: "QRIS", status: "Selesai" },
  { id: "INV-20261216-007", date: "09:18", customer: "Pelanggan umum", items: 1, total: 18000, method: "Tunai", status: "Selesai" },
  { id: "INV-20261216-006", date: "08:56", customer: "Pelanggan umum", items: 3, total: 51000, method: "Transfer", status: "Selesai" },
  { id: "INV-20261216-005", date: "08:21", customer: "Pelanggan umum", items: 2, total: 32000, method: "QRIS", status: "Selesai" },
];

type PosContextValue = {
  products: Product[];
  sales: Sale[];
  stockMovements: StockMovement[];
  cart: Record<number, number>;
  notice: string;
  paymentMethod: PaymentMethod;
  setPaymentMethod: Dispatch<SetStateAction<PaymentMethod>>;
  paid: string;
  setPaid: Dispatch<SetStateAction<string>>;
  discount: string;
  setDiscount: Dispatch<SetStateAction<string>>;
  setNotice: (message: string) => void;
  setCart: Dispatch<SetStateAction<Record<number, number>>>;
  updateQuantity: (productId: number, amount: number) => void;
  completeSale: (method: PaymentMethod, paid: string, discount: string) => { ok: true; invoice: string } | { ok: false };
  deleteSales: (saleIds: string[]) => void;
  addProduct: (name: string, category: ProductCategory, price: number) => boolean;
  toggleProduct: (productId: number) => void;
  adjustStock: (product: Product, quantity: number, mode: "add" | "subtract", reason: string) => boolean;
};

const PosContext = createContext<PosContextValue | null>(null);

function parseStorageValue<T>(value: string | null, fallback: T): T {
  try {
    return value === null ? fallback : (JSON.parse(value) as T);
  } catch {
    return fallback;
  }
}

function readStorage<T>(key: string, fallback: T): T {
  return parseStorageValue(window.localStorage.getItem(key), fallback);
}

export function PosProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState(initialProducts);
  const [sales, setSales] = useState(initialSales);
  const [stockMovements, setStockMovements] = useState<StockMovement[]>([]);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [notice, setNotice] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Tunai");
  const [paid, setPaid] = useState("");
  const [discount, setDiscount] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setProducts(readStorage("saku-products", initialProducts));
      setSales(readStorage("saku-sales", initialSales));
      setStockMovements(readStorage("saku-stock-movements", []));
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    const syncStorage = (event: StorageEvent) => {
      if (event.storageArea !== window.localStorage) return;
      if (event.key === null || event.key === "saku-products") {
        setProducts(parseStorageValue(event.newValue, initialProducts));
      }
      if (event.key === null || event.key === "saku-sales") {
        setSales(parseStorageValue(event.newValue, initialSales));
      }
      if (event.key === null || event.key === "saku-stock-movements") {
        setStockMovements(parseStorageValue(event.newValue, []));
      }
    };

    window.addEventListener("storage", syncStorage);
    return () => window.removeEventListener("storage", syncStorage);
  }, [hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem("saku-products", JSON.stringify(products));
  }, [products, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem("saku-sales", JSON.stringify(sales));
  }, [sales, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem("saku-stock-movements", JSON.stringify(stockMovements));
  }, [stockMovements, hydrated]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const updateQuantity = (productId: number, amount: number) => {
    const product = products.find((item) => item.id === productId);
    setCart((current) => {
      const next = Math.min(product?.stock ?? 0, (current[productId] ?? 0) + amount);
      if (next <= 0) {
        const nextCart = { ...current };
        delete nextCart[productId];
        return nextCart;
      }
      return { ...current, [productId]: next };
    });
    if (product && amount > 0 && (cart[productId] ?? 0) >= product.stock) setNotice("Stok produk tidak mencukupi.");
  };

  const completeSale = (method: PaymentMethod, paid: string, discount: string) => {
    const cartItems = Object.entries(cart)
      .map(([id, quantity]) => ({ product: products.find((item) => item.id === Number(id)), quantity }))
      .filter((entry): entry is { product: Product; quantity: number } => Boolean(entry.product && entry.quantity > 0));
    const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const discountAmount = Math.min(subtotal, Math.max(0, Number(discount) || 0));
    const total = subtotal - discountAmount;
    const paymentAmount = method === "Tunai" ? Number(paid) : total;
    if (!cartItems.length) return { ok: false as const };
    if (paymentAmount < total) {
      setNotice("Nominal pembayaran masih kurang dari total transaksi.");
      return { ok: false as const };
    }

    const now = new Date();
    const invoice = `INV-${now.toISOString().slice(0, 10).replaceAll("-", "")}-${String(now.getTime()).slice(-6)}`;
    setSales((current) => [{
      id: invoice,
      date: now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
      createdAt: now.toISOString(),
      customer: "Pelanggan umum",
      items: cartItems.reduce((sum, item) => sum + item.quantity, 0),
      total,
      method,
      status: "Selesai",
      grossProfit: cartItems.reduce((sum, item) => sum + (item.product.price - item.product.cost) * item.quantity, 0) - discountAmount,
    }, ...current]);
    setProducts((current) => current.map((product) => ({ ...product, stock: product.stock - (cart[product.id] ?? 0) })));
    setStockMovements((current) => [
      ...cartItems.map(({ product, quantity }) => ({
        id: Date.now() + product.id,
        product: product.name,
        quantity: -quantity,
        reason: `Penjualan ${invoice}`,
        date: now.toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }),
      })),
      ...current,
    ]);
    setCart({});
    setNotice(`Transaksi berhasil disimpan · ${invoice}`);
    return { ok: true as const, invoice };
  };

  const deleteSales = (saleIds: string[]) => {
    const idsToDelete = new Set(saleIds);
    const deletedCount = sales.filter((sale) => idsToDelete.has(sale.id)).length;
    if (!deletedCount) return;

    setSales((current) => current.filter((sale) => !idsToDelete.has(sale.id)));
    setNotice(`${deletedCount} transaksi berhasil dihapus.`);
  };

  const addProduct = (name: string, category: ProductCategory, price: number) => {
    if (!name.trim() || price <= 0) {
      setNotice("Isi nama dan harga produk dengan benar.");
      return false;
    }
    setProducts((current) => [...current, {
      id: Date.now(),
      name: name.trim(),
      category,
      price,
      cost: 0,
      stock: 0,
      color: "green",
      emoji: category === "Minuman" ? "🥤" : category === "Makanan" ? "🥪" : "🍪",
      active: true,
    }]);
    setNotice("Produk baru berhasil ditambahkan.");
    return true;
  };

  const toggleProduct = (productId: number) => {
    setProducts((current) => current.map((product) => product.id === productId ? { ...product, active: !product.active } : product));
  };

  const adjustStock = (product: Product, quantity: number, mode: "add" | "subtract", reason: string) => {
    if (!reason.trim() || quantity <= 0) {
      setNotice("Jumlah stok dan alasan penyesuaian wajib diisi.");
      return false;
    }
    if (mode === "subtract" && quantity > product.stock) {
      setNotice("Jumlah pengurangan melebihi stok yang tersedia.");
      return false;
    }
    const change = (mode === "add" ? 1 : -1) * quantity;
    setProducts((current) => current.map((item) => item.id === product.id ? { ...item, stock: item.stock + change } : item));
    setStockMovements((current) => [{
      id: Date.now(),
      product: product.name,
      quantity: change,
      reason: reason.trim(),
      date: new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }),
    }, ...current]);
    setNotice("Penyesuaian persediaan berhasil dicatat.");
    return true;
  };

  const value = {
    products, sales, stockMovements, cart, notice,
    paymentMethod, setPaymentMethod, paid, setPaid, discount, setDiscount, deleteSales,
    setNotice, setCart, updateQuantity, completeSale, addProduct, toggleProduct, adjustStock,
  };

  return <PosContext.Provider value={value}>{children}</PosContext.Provider>;
}

export function usePos() {
  const context = useContext(PosContext);
  if (!context) throw new Error("usePos must be used within PosProvider");
  return context;
}

export function rupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);
}
