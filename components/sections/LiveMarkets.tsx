"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { markets, type Ticker } from "@/lib/content";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";

function formatPrice(price: number, decimals: number): string {
  return (
    "$" +
    price.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
  );
}

function formatChange(changePct: number): string {
  return `${changePct >= 0 ? "+" : ""}${changePct.toFixed(2)}%`;
}

function sparkPoints(spark: number[]): string {
  const min = Math.min(...spark);
  const max = Math.max(...spark);
  const range = max - min || 1;
  return spark
    .map((v, i) => {
      const x = (i / (spark.length - 1)) * 100;
      const y = 30 - ((v - min) / range) * 26;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
}

function Sparkline({ spark, up, id }: { spark: number[]; up: boolean; id: string }) {
  const color = up ? "#013F9F" : "#F2555A";
  const line = sparkPoints(spark);
  const gid = `spark-${id}`;
  return (
    <svg
      viewBox="0 0 100 32"
      preserveAspectRatio="none"
      className="h-8 w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`${line} 100,32 0,32`} fill={`url(#${gid})`} />
      <polyline
        points={line}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function CoinIcon({ symbol }: { symbol: string }) {
  const ring = "rgba(0,0,0,0.10)";
  switch (symbol) {
    case "BTC":
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="11.5" fill="#F7931A" stroke={ring} strokeWidth="0.5" />
          <g fill="#fff">
            <rect x="7" y="4.8" width="6" height="1.8" rx="0.9" />
            <rect x="7" y="17.4" width="6" height="1.8" rx="0.9" />
            <rect x="9" y="6.6" width="2" height="10.8" rx="1" />
            <rect x="11" y="6.6" width="5.5" height="4.2" rx="2.1" />
            <rect x="11" y="12.4" width="5.5" height="5" rx="2.5" />
          </g>
        </svg>
      );
    case "ETH":
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="11.5" fill="#627EEA" stroke={ring} strokeWidth="0.5" />
          <path fill="#fff" opacity=".6" d="M12 4l6.5 8.5L12 16.5 5.5 12.5z" />
          <path fill="#fff" d="M12 16.5L5.5 12.5 12 20l6.5-7.5z" />
        </svg>
      );
    case "SOL":
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="coin-sol" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#9945FF" />
              <stop offset="1" stopColor="#14F195" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="11.5" fill="url(#coin-sol)" stroke={ring} strokeWidth="0.5" />
          <g stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none">
            <line x1="7.5" y1="17.5" x2="16.5" y2="8.5" />
            <line x1="7.5" y1="14" x2="16.5" y2="5" />
            <line x1="7.5" y1="21" x2="16.5" y2="12" />
          </g>
        </svg>
      );
    case "XRP":
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="11.5" fill="#23292F" stroke="rgba(0,0,0,0.15)" strokeWidth="0.8" />
          <path d="M8.2 8.2l7.6 7.6M15.8 8.2l-7.6 7.6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface-2 text-xs font-bold text-ink-muted">
          {symbol.slice(0, 1)}
        </span>
      );
  }
}

function TickerRow({ ticker }: { ticker: Ticker }) {
  const up = ticker.changePct >= 0;
  return (
    <li className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-line py-4 last:border-0 md:grid-cols-[1.35fr_1.4fr_1fr_0.8fr]">
      <div className="flex items-center gap-3">
        <CoinIcon symbol={ticker.symbol} />
        <div className="leading-tight">
          <p className="font-semibold text-ink">{ticker.symbol}</p>
          <p className="text-small text-ink-faint">{ticker.pair}</p>
        </div>
      </div>

      <div className="hidden md:block">
        <Sparkline spark={ticker.spark} up={up} id={ticker.symbol} />
      </div>

      <div className="hidden text-right font-mono text-body text-ink md:block">
        {formatPrice(ticker.price, ticker.decimals)}
      </div>

      <div className="text-right">
        <p className="font-mono text-small text-ink md:hidden">
          {formatPrice(ticker.price, ticker.decimals)}
        </p>
        <div className="mt-1 md:hidden">
          <Sparkline spark={ticker.spark} up={up} id={ticker.symbol} />
        </div>
        <div className="mt-1 md:mt-0">
          <Badge variant={up ? "success" : "danger"}>
            {formatChange(ticker.changePct)}
          </Badge>
        </div>
      </div>
    </li>
  );
}

export default function LiveMarkets() {
  const [tickers, setTickers] = useState<Ticker[]>(() => markets.tickers);

  useEffect(() => {
    const id = setInterval(() => {
      setTickers((prev) =>
        prev.map((t) => {
          const delta = (Math.random() - 0.5) * 0.0004; // ±0.02% drift
          const price = t.price * (1 + delta);
          const changePct = t.changePct + delta * 100;
          const last = t.spark[t.spark.length - 1];
          const next = Math.max(20, Math.min(55, last + (Math.random() - 0.5) * 2.4));
          return {
            ...t,
            price,
            changePct,
            spark: [...t.spark.slice(1), next],
          };
        }),
      );
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const headerCols = useMemo(
    () => ["Asset", "Last 24h", "Price", "Change"],
    [],
  );

  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-grid opacity-50"
        aria-hidden
      />
      <Container className="relative">
        <div className="grid grid-cols-1 gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="flex flex-col gap-5">
              <p className="text-small font-semibold uppercase tracking-[0.22em] text-brand">
                {markets.eyebrow}
              </p>
              <h2 className="text-h2 text-ink">{markets.h2}</h2>
              <p className="max-w-md text-body text-ink-muted">{markets.body}</p>
              <ul className="flex flex-col gap-3">
                {markets.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-brand"
                      aria-hidden
                    />
                    <span className="text-body text-ink">{point}</span>
                  </li>
                ))}
              </ul>
              <div>
                <Button href={markets.cta.href}>{markets.cta.label}</Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="overflow-hidden rounded-card border border-line bg-surface shadow-card">
              <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                <p className="flex items-center gap-2 text-small font-semibold uppercase tracking-[0.18em] text-ink">
                  {markets.widgetLabel}
                </p>
                <span className="flex items-center gap-1.5 text-small text-ink-muted">
                  <span className="inline-block h-2 w-2 rounded-full bg-brand animate-pulse-dot" />
                  Live
                </span>
              </div>

              {/* Column headers (desktop) */}
              <div className="hidden grid-cols-[1.35fr_1.4fr_1fr_0.8fr] gap-3 border-b border-line px-5 py-2.5 text-small font-medium text-ink-faint md:grid">
                {headerCols.map((col, i) => (
                  <span key={col} className={i > 0 ? "text-right" : ""}>
                    {col}
                  </span>
                ))}
              </div>

              <ul className="px-5">
                {tickers.map((t) => (
                  <TickerRow key={t.symbol} ticker={t} />
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
