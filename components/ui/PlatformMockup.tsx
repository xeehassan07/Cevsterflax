import { cn } from "@/lib/cn";
import {
  ArrowLeftRight,
  Bell,
  ChevronDown,
  Home,
  LineChart,
  Settings,
  TrendingUp,
  User,
  Wallet,
} from "lucide-react";

/* Deterministic, server-rendered mock data so the chart is stable across
   renders and never causes an SSR/hydration mismatch. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Candle = { open: number; close: number; high: number; low: number };

const rand = mulberry32(0xcef5);
let price = 66300;
const candles: Candle[] = Array.from({ length: 28 }, () => {
  const open = price;
  const close = open + (rand() - 0.42) * 340;
  const high = Math.max(open, close) + rand() * 170;
  const low = Math.min(open, close) - rand() * 170;
  price = close;
  return { open, close, high, low };
});

const orderBook = {
  asks: [
    { price: "67,641", size: "0.42" },
    { price: "67,638", size: "0.28" },
  ],
  bids: [
    { price: "67,630", size: "0.55" },
    { price: "67,624", size: "0.31" },
  ],
};

const TIMEFRAMES = ["1H", "4H", "1D", "1W", "1M"];

const NAV = [
  { icon: Home, label: "Home", active: false },
  { icon: LineChart, label: "Markets", active: false },
  { icon: ArrowLeftRight, label: "Trade", active: true },
  { icon: Wallet, label: "Portfolio", active: false },
  { icon: Settings, label: "More", active: false },
];

function CandlestickChart() {
  const W = 300;
  const H = 120;
  const PAD_LEFT = 8;
  const LABEL_W = 46;
  const PAD_TOP = 14;
  const PAD_BOTTOM = 6;
  const plotW = W - PAD_LEFT - LABEL_W;
  const plotH = H - PAD_TOP - PAD_BOTTOM;

  const min = Math.min(...candles.map((c) => c.low));
  const max = Math.max(...candles.map((c) => c.high));
  const range = max - min || 1;
  const y = (v: number) => PAD_TOP + ((max - v) / range) * plotH;
  const slot = plotW / candles.length;
  const bodyW = Math.max(2, slot * 0.55);

  const levels = [0, 1, 2, 3, 4].map((i) => max - (range * i) / 4);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" aria-hidden="true">
      {levels.map((lv, i) => (
        <line
          key={i}
          x1={PAD_LEFT}
          x2={PAD_LEFT + plotW}
          y1={y(lv)}
          y2={y(lv)}
          stroke="rgba(0,0,0,0.06)"
          strokeWidth={1}
        />
      ))}
      {candles.map((c, i) => {
        const cx = PAD_LEFT + slot * i + slot / 2;
        const up = c.close >= c.open;
        const color = up ? "#013F9F" : "#F2555A";
        const top = Math.min(y(c.open), y(c.close));
        const h = Math.max(2, Math.abs(y(c.open) - y(c.close)));
        return (
          <g key={i}>
            <line
              x1={cx}
              x2={cx}
              y1={y(c.high)}
              y2={y(c.low)}
              stroke={color}
              strokeWidth={1.4}
            />
            <rect
              x={cx - bodyW / 2}
              y={top}
              width={bodyW}
              height={h}
              rx={1}
              fill={color}
            />
          </g>
        );
      })}
      {levels.map((lv, i) => (
        <text
          key={i}
          x={W - 6}
          y={y(lv) + 3}
          textAnchor="end"
          fontSize={8}
          fill="rgba(0,0,0,0.42)"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        >
          {"$" + (lv / 1000).toFixed(1) + "k"}
        </text>
      ))}
    </svg>
  );
}

export default function PlatformMockup({ alt }: { alt: string }) {
  return (
    <div role="img" aria-label={alt} className="flex flex-col bg-base">
      {/* status bar */}
      <div className="flex items-center justify-between px-5 pt-3 text-[10px] font-medium text-ink-faint">
        <span>9:41</span>
        <div className="flex items-center gap-1.5">
          <span>5G</span>
          <svg width="15" height="8" viewBox="0 0 15 8" aria-hidden="true">
            <rect
              x="0.5"
              y="0.5"
              width="12"
              height="7"
              rx="2"
              fill="none"
              stroke="currentColor"
              opacity="0.5"
            />
            <rect x="2" y="2" width="8" height="4" rx="1" fill="currentColor" />
            <rect
              x="13"
              y="2.5"
              width="2"
              height="3"
              rx="0.8"
              fill="currentColor"
              opacity="0.5"
            />
          </svg>
        </div>
      </div>

      {/* app header */}
      <div className="flex items-center justify-between px-5 pt-3">
        <div className="flex items-center gap-2">
          <div className="grid h-6 w-6 place-items-center rounded-md bg-brand text-[11px] font-bold text-white">
            C
          </div>
          <span className="text-sm font-semibold text-ink">Cevsterflax</span>
        </div>
        <div className="flex items-center gap-3 text-ink-muted">
          <Bell className="h-4 w-4" aria-hidden="true" />
          <User className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>

      {/* market + price */}
      <div className="px-5 pt-4">
        <div className="flex items-center gap-1.5 text-sm font-semibold text-ink">
          BTC / USDT
          <ChevronDown className="h-4 w-4 text-ink-muted" aria-hidden="true" />
        </div>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-2xl font-bold tracking-tight text-ink">
            $67,630
          </span>
          <span className="flex items-center gap-1 text-xs font-semibold text-brand">
            <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
            +1.24%
          </span>
        </div>
      </div>

      {/* timeframe tabs */}
      <div className="flex gap-1 px-5 pt-4">
        {TIMEFRAMES.map((tf) => (
          <span
            key={tf}
            className={cn(
              "rounded-full px-2.5 py-1 text-[11px] font-medium",
              tf === "1D" ? "bg-brand/15 text-brand" : "text-ink-muted",
            )}
          >
            {tf}
          </span>
        ))}
      </div>

      {/* chart */}
      <div className="px-5 pt-2">
        <CandlestickChart />
      </div>

      {/* buy / sell */}
      <div className="grid grid-cols-2 gap-2 px-5 pt-3">
        <div className="rounded-lg bg-danger py-2.5 text-center text-sm font-semibold text-white">
          Sell
        </div>
        <div className="rounded-lg bg-brand py-2.5 text-center text-sm font-semibold text-white">
          Buy
        </div>
      </div>

      {/* order book */}
      <div className="px-5 pt-3 pb-4">
        <div className="rounded-lg border border-line bg-surface p-3">
          <div className="flex justify-between text-[10px] font-medium text-ink-faint">
            <span>Price (USDT)</span>
            <span>Amount (BTC)</span>
          </div>
          <div className="mt-1.5 flex flex-col gap-1">
            {orderBook.asks.map((a) => (
              <div
                key={a.price}
                className="flex justify-between font-mono text-[11px]"
              >
                <span className="text-danger">{a.price}</span>
                <span className="text-ink-muted">{a.size}</span>
              </div>
            ))}
            <div className="my-1 flex items-center justify-between border-y border-line py-1 font-mono text-[11px]">
              <span className="text-ink-faint">Spread</span>
              <span className="text-brand">67,630</span>
            </div>
            {orderBook.bids.map((b) => (
              <div
                key={b.price}
                className="flex justify-between font-mono text-[11px]"
              >
                <span className="text-brand">{b.price}</span>
                <span className="text-ink-muted">{b.size}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* bottom nav */}
      <div className="flex items-center justify-around border-t border-line px-2 py-2.5">
        {NAV.map(({ icon: Icon, label, active }) => (
          <div
            key={label}
            className={cn(
              "flex flex-col items-center gap-0.5 text-[9px] font-medium",
              active ? "text-brand" : "text-ink-faint",
            )}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
