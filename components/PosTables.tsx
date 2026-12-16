import { Icon } from "./Icon";
import type { Sale, StockMovement } from "./PosProvider";
import { rupiah } from "./PosProvider";

export function SalesTable({
  sales,
  showCustomer = false,
  selectable = false,
  selectedIds,
  onToggleSale,
}: {
  sales: Sale[];
  showCustomer?: boolean;
  selectable?: boolean;
  selectedIds?: ReadonlySet<string>;
  onToggleSale?: (saleId: string) => void;
}) {
  if (!sales.length) return <div className="table-empty"><span>🧾</span><strong>Belum ada transaksi</strong><small>Transaksi yang selesai akan muncul di sini.</small></div>;
  return <div className="table-scroll"><table className="data-table sales-table"><thead><tr>{selectable && <th scope="col">PILIH</th>}<th>NO. INVOICE</th>{showCustomer && <th>PELANGGAN</th>}<th>WAKTU</th><th>ITEM</th><th>METODE</th><th>TOTAL</th><th>STATUS</th></tr></thead><tbody>{sales.map((sale) => <tr key={sale.id}>{selectable && <td><input className="sale-checkbox" type="checkbox" checked={selectedIds?.has(sale.id) ?? false} onChange={() => onToggleSale?.(sale.id)} aria-label={`Pilih transaksi ${sale.id}`} /></td>}<td className="invoice-number">{sale.id}</td>{showCustomer && <td>{sale.customer}</td>}<td><span className="time-cell"><Icon name="clock" size={14} />{sale.date}</span></td><td>{sale.items} item</td><td><span className="payment-cell">{sale.method === "QRIS" ? "▦" : sale.method === "Tunai" ? "💵" : "🏦"} {sale.method}</span></td><td className="table-price">{rupiah(sale.total)}</td><td><span className="status-pill status-active"><i />Selesai</span></td></tr>)}</tbody></table></div>;
}

export function StockMovementHistory({ movements }: { movements: StockMovement[] }) {
  return (
    <section className="panel stock-history-panel">
      <div className="panel-heading">
        <div><h2>Riwayat perubahan stok</h2><p>Penjualan dan penyesuaian stok terakhir.</p></div>
      </div>
      {movements.length ? (
        <div className="table-scroll">
          <table className="data-table">
            <thead><tr><th>PRODUK</th><th>PERUBAHAN</th><th>ALASAN</th><th>WAKTU</th></tr></thead>
            <tbody>{movements.slice(0, 8).map((movement) => <tr key={movement.id}>
              <td className="invoice-number">{movement.product}</td>
              <td className={movement.quantity > 0 ? "movement-add" : "movement-subtract"}>{movement.quantity > 0 ? "+" : ""}{movement.quantity} pcs</td>
              <td>{movement.reason}</td>
              <td>{movement.date}</td>
            </tr>)}</tbody>
          </table>
        </div>
      ) : <div className="history-empty">Belum ada perubahan stok yang tercatat.</div>}
    </section>
  );
}
