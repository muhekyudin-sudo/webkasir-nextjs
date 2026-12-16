import { rupiah, type Sale } from "./PosProvider";

type SalesChartProps = {
  sales: Sale[];
  showPeriodTotal?: boolean;
  chartClassName?: string;
};

function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function getSaleDate(sale: Sale) {
  if (sale.createdAt) {
    const createdAt = new Date(sale.createdAt);
    if (!Number.isNaN(createdAt.getTime())) return createdAt;
  }

  const invoiceDate = sale.id.match(/^INV-(\d{4})(\d{2})(\d{2})-/);
  if (!invoiceDate) return null;

  const [, year, month, day] = invoiceDate;
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  if (
    date.getFullYear() !== Number(year) ||
    date.getMonth() !== Number(month) - 1 ||
    date.getDate() !== Number(day)
  ) return null;
  return date;
}

function compactRupiah(amount: number) {
  if (amount >= 1_000_000) {
    return `Rp ${(amount / 1_000_000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`;
  }
  if (amount >= 1_000) {
    return `Rp ${(amount / 1_000).toLocaleString("id-ID", { maximumFractionDigits: 1 })}k`;
  }
  return `Rp ${Math.round(amount).toLocaleString("id-ID")}`;
}

export function SalesChart({ sales, showPeriodTotal = false, chartClassName = "" }: SalesChartProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - index));
    return date;
  });
  const totalsByDate = new Map<string, number>();

  sales.forEach((sale) => {
    const date = getSaleDate(sale);
    if (!date) return;
    const key = dateKey(date);
    totalsByDate.set(key, (totalsByDate.get(key) ?? 0) + sale.total);
  });

  const dailySales = days.map((date) => ({
    date,
    total: totalsByDate.get(dateKey(date)) ?? 0,
  }));
  const periodTotal = dailySales.reduce((sum, day) => sum + day.total, 0);
  const chartScale = Math.max(...dailySales.map((day) => day.total), 1_000);
  const points = dailySales.map((day, index) => ({
    x: (index / (dailySales.length - 1)) * 700,
    y: 175 - (day.total / chartScale) * 160,
  }));
  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"}${point.x},${point.y}`)
    .join(" ");
  const areaPath = `${linePath} L700 190 L0 190 Z`;
  const gridPath = [15, 55, 95, 135, 175].map((y) => `M0 ${y}H700`).join(" ");
  const lastPoint = points[points.length - 1];

  return (
    <>
      <div className="chart-legend">
        <span><i className="legend-dot" /> Penjualan</span>
        {showPeriodTotal && <span className="chart-total">{rupiah(periodTotal)} <small>total 7 hari</small></span>}
      </div>
      <div className={`chart-wrap ${chartClassName}`}>
        <div className="chart-y-labels">
          {[4, 3, 2, 1, 0].map((step) => <span key={step}>{compactRupiah(chartScale * step / 4)}</span>)}
        </div>
        <svg className="sales-chart" viewBox="0 0 700 190" preserveAspectRatio="none" role="img" aria-label="Grafik penjualan tujuh hari terakhir">
          <defs>
            <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#0d8067" stopOpacity=".17" />
              <stop offset="100%" stopColor="#0d8067" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="chart-gridline" d={gridPath} />
          <path fill="url(#chartFill)" d={areaPath} />
          <path className="chart-line" d={linePath} />
          <circle className="chart-point" cx={lastPoint.x} cy={lastPoint.y} r="5" />
        </svg>
      </div>
      <div className="chart-days">
        {dailySales.map(({ date }) => <span key={dateKey(date)}>{date.toLocaleDateString("id-ID", { day: "numeric", month: "short" })}</span>)}
      </div>
    </>
  );
}
