import { useCallback, useEffect, useRef, useState } from 'react';
import {
  COMPANIES,
  SECTOR_META,
  SECTOR_ORDER,
  type SectorKey,
  type TrackerCompany,
} from '@/data/tracker-companies';

// ─── Types ───────────────────────────────────────────────────

interface QuoteData {
  price: number | null;
  change: number | null;
  changePercent: number | null;
  marketCap: number | null;
  volume: number | null;
  high52: number | null;
  low52: number | null;
  bid?: number | null;
  ask?: number | null;
}

type SortMode =
  | 'sector'
  | 'ticker'
  | 'price-desc'
  | 'price-asc'
  | 'change-desc'
  | 'change-asc'
  | 'mcap-desc';

type ViewMode = 'grid' | 'table';

// ─── Formatting helpers ──────────────────────────────────────

function fmtPrice(v: number | null | undefined): string {
  if (v == null || isNaN(v)) return '\u2014';
  return '$' + v.toFixed(v >= 100 ? 0 : v >= 1 ? 2 : 3);
}

function fmtChange(v: number | null | undefined): string {
  if (v == null || isNaN(v)) return '\u2014';
  const sign = v >= 0 ? '+' : '';
  return sign + v.toFixed(v >= 10 ? 1 : 2) + '%';
}

function fmtMcap(v: number | null | undefined): string {
  if (v == null || isNaN(v)) return '\u2014';
  if (v >= 1e9) return '$' + (v / 1e9).toFixed(2) + 'B';
  if (v >= 1e6) return '$' + (v / 1e6).toFixed(0) + 'M';
  if (v >= 1e3) return '$' + (v / 1e3).toFixed(0) + 'K';
  return '$' + v.toFixed(0);
}

function fmtVol(v: number | null | undefined): string {
  if (v == null || isNaN(v)) return '\u2014';
  if (v >= 1e6) return (v / 1e6).toFixed(1) + 'M';
  if (v >= 1e3) return (v / 1e3).toFixed(0) + 'K';
  return v.toString();
}

function changeClass(v: number | null | undefined): 'up' | 'down' | 'flat' {
  if (v == null || isNaN(v) || v === 0) return 'flat';
  return v > 0 ? 'up' : 'down';
}

// ─── Sparkline SVG ───────────────────────────────────────────

function Sparkline({ data, color }: { data: number[]; color: string }) {
  if (!data || data.length < 2) return null;
  const w = 240,
    h = 36,
    pad = 2;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - min) / range) * (h - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const gradId = `sg-${Math.random().toString(36).slice(2, 8)}`;
  const endColor = data[data.length - 1] >= data[0] ? '#68D34D' : '#F45141';
  const lineColor = color || endColor;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-full">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lineColor} stopOpacity={0.2} />
          <stop offset="100%" stopColor={lineColor} stopOpacity={0} />
        </linearGradient>
      </defs>
      <polygon
        points={`${points[0].split(',')[0]},${h} ${points.join(' ')} ${points[points.length - 1].split(',')[0]},${h}`}
        fill={`url(#${gradId})`}
      />
      <polyline
        points={points.join(' ')}
        fill="none"
        stroke={lineColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ─── Main component ──────────────────────────────────────────

export default function StockTracker() {
  const [stockData, setStockData] = useState<Record<string, QuoteData>>({});
  const [sparkData, setSparkData] = useState<Record<string, number[]>>({});
  const [sector, setSector] = useState<SectorKey | 'all'>('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortMode>('sector');
  const [view, setView] = useState<ViewMode>('grid');
  const [status, setStatus] = useState<'loading' | 'live' | 'partial' | 'offline'>('loading');
  const [lastUpdate, setLastUpdate] = useState<string>('');
  const isLoading = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ── Data fetching ──

  const fetchAllData = useCallback(async () => {
    if (isLoading.current) return;
    isLoading.current = true;
    setStatus('loading');

    const activeTickers = COMPANIES.filter((c) => !c.delisted).map((c) => c.ticker);
    const newStockData: Record<string, QuoteData> = {};
    const newSparkData: Record<string, number[]> = {};

    // Phase 1: Batch quotes from Markit
    try {
      const res = await fetch(`/api/tracker/quotes?tickers=${activeTickers.join(',')}`);
      const data = await res.json();
      if (data.quotes) {
        for (const [ticker, q] of Object.entries(data.quotes) as [string, any][]) {
          newStockData[ticker] = {
            price: q.price,
            change: q.change,
            changePercent: q.changePercent,
            marketCap: q.marketCap,
            volume: q.volume,
            high52: null,
            low52: null,
            bid: q.bid,
            ask: q.ask,
          };
        }
      }
    } catch {
      // continue to chart phase
    }

    // Progressive update after quotes
    setStockData({ ...newStockData });

    // Phase 2: Chart data (sparklines + 52w) in batches of 8
    const batchSize = 8;
    for (let i = 0; i < activeTickers.length; i += batchSize) {
      const batch = activeTickers.slice(i, i + batchSize);
      await Promise.allSettled(
        batch.map(async (ticker) => {
          try {
            const res = await fetch(`/api/tracker/chart/${ticker}`);
            if (!res.ok) return;
            const chart = await res.json();
            if (!chart?.ticker) return;

            if (newStockData[ticker]) {
              newStockData[ticker].high52 = chart.high52 ?? null;
              newStockData[ticker].low52 = chart.low52 ?? null;
              if (newStockData[ticker].price == null && chart.price) {
                newStockData[ticker].price = chart.price;
              }
            } else {
              const prevClose = chart.prevClose;
              const price = chart.price;
              let change = null,
                changePct = null;
              if (prevClose && price) {
                change = price - prevClose;
                changePct = (change / prevClose) * 100;
              }
              newStockData[ticker] = {
                price,
                change,
                changePercent: changePct,
                marketCap: null,
                volume: chart.volume,
                high52: chart.high52,
                low52: chart.low52,
              };
            }
            if (chart.closes?.length > 1) {
              newSparkData[ticker] = chart.closes;
            }
          } catch {
            // skip
          }
        }),
      );
      // Progressive render after each batch
      setStockData({ ...newStockData });
      setSparkData({ ...newSparkData });
    }

    // Final status
    const loaded = Object.keys(newStockData).filter((t) => newStockData[t]?.price != null).length;
    if (loaded === 0) {
      setStatus('offline');
    } else if (loaded < activeTickers.length - 5) {
      setStatus('partial');
    } else {
      setStatus('live');
    }

    setLastUpdate(new Date().toLocaleTimeString());
    isLoading.current = false;
  }, []);

  useEffect(() => {
    fetchAllData();
    intervalRef.current = setInterval(fetchAllData, 5 * 60 * 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchAllData]);

  // ── Computed stats ──

  let totalMcap = 0,
    gainers = 0,
    losers = 0,
    totalChange = 0,
    counted = 0;
  const dataLoaded = Object.keys(stockData).length > 0;

  for (const c of COMPANIES) {
    const d = stockData[c.ticker];
    if (!d) continue;
    if (d.marketCap) totalMcap += d.marketCap;
    if (d.changePercent != null && d.changePercent > 0) gainers++;
    if (d.changePercent != null && d.changePercent < 0) losers++;
    if (d.changePercent != null) {
      totalChange += d.changePercent;
      counted++;
    }
  }
  const avgChange = counted > 0 ? totalChange / counted : 0;

  // ── Filter & sort ──

  let filtered = [...COMPANIES];
  if (sector !== 'all') filtered = filtered.filter((c) => c.sector === sector);
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (c) =>
        c.ticker.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.desc.toLowerCase().includes(q),
    );
  }
  switch (sort) {
    case 'ticker':
      filtered.sort((a, b) => a.ticker.localeCompare(b.ticker));
      break;
    case 'price-desc':
      filtered.sort((a, b) => (stockData[b.ticker]?.price ?? 0) - (stockData[a.ticker]?.price ?? 0));
      break;
    case 'price-asc':
      filtered.sort((a, b) => (stockData[a.ticker]?.price ?? 0) - (stockData[b.ticker]?.price ?? 0));
      break;
    case 'change-desc':
      filtered.sort(
        (a, b) =>
          (stockData[b.ticker]?.changePercent ?? 0) - (stockData[a.ticker]?.changePercent ?? 0),
      );
      break;
    case 'change-asc':
      filtered.sort(
        (a, b) =>
          (stockData[a.ticker]?.changePercent ?? 0) - (stockData[b.ticker]?.changePercent ?? 0),
      );
      break;
    case 'mcap-desc':
      filtered.sort(
        (a, b) => (stockData[b.ticker]?.marketCap ?? 0) - (stockData[a.ticker]?.marketCap ?? 0),
      );
      break;
  }

  // ── Sector counts ──
  const sectorCounts: Record<string, number> = { all: COMPANIES.length };
  for (const s of SECTOR_ORDER) {
    sectorCounts[s] = COMPANIES.filter((c) => c.sector === s).length;
  }

  return (
    <div className="w-full">
      {/* Stats bar */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
        <StatCard label="Companies" value="50" accent />
        <StatCard label="Total Market Cap" value={dataLoaded ? fmtMcap(totalMcap) : '\u2014'} accent />
        <StatCard label="Gainers Today" value={dataLoaded ? String(gainers) : '\u2014'} variant="up" />
        <StatCard label="Losers Today" value={dataLoaded ? String(losers) : '\u2014'} variant="down" />
        <StatCard
          label="Avg Change"
          value={dataLoaded ? fmtChange(avgChange) : '\u2014'}
          variant={avgChange > 0 ? 'up' : avgChange < 0 ? 'down' : undefined}
        />
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 mb-6 pb-4 border-b border-bark/10">
        {/* Status */}
        <div className="font-mono text-[11px] uppercase tracking-tight text-bark/50 flex items-center gap-1.5 mr-auto lg:mr-0">
          {status === 'loading' && (
            <>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-wattle animate-pulse" />
              Fetching data...
            </>
          )}
          {status === 'live' && (
            <>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-gumleaf animate-pulse" />
              Live {lastUpdate && `\u00B7 ${lastUpdate}`}
            </>
          )}
          {status === 'partial' && (
            <>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-wattle animate-pulse" />
              Partial data {lastUpdate && `\u00B7 ${lastUpdate}`}
            </>
          )}
          {status === 'offline' && (
            <>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-clay" />
              Offline
            </>
          )}
        </div>

        {/* Sector filters */}
        <div className="flex flex-wrap gap-1.5 w-full lg:w-auto order-3 lg:order-none">
          <SectorButton
            active={sector === 'all'}
            onClick={() => setSector('all')}
            label={`All (${sectorCounts.all})`}
          />
          {SECTOR_ORDER.map((s) => (
            <SectorButton
              key={s}
              active={sector === s}
              onClick={() => setSector(s)}
              label={`${SECTOR_META[s].shortLabel} (${sectorCounts[s]})`}
            />
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-bark/30 text-sm pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </span>
          <input
            type="text"
            placeholder="Search ticker or name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-mist border border-bark/15 py-2 pl-8 pr-3 font-mono text-[12px] text-bark placeholder:text-bark/30 w-[180px] lg:w-[200px] focus:outline-none focus:border-coast transition-colors"
          />
        </div>

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortMode)}
          className="bg-mist border border-bark/15 py-2 px-3 font-mono text-[12px] text-bark cursor-pointer focus:outline-none focus:border-coast transition-colors"
        >
          <option value="sector">Sort: Sector</option>
          <option value="ticker">Sort: Ticker A-Z</option>
          <option value="price-desc">Sort: Price High-Low</option>
          <option value="price-asc">Sort: Price Low-High</option>
          <option value="change-desc">Sort: Best Performers</option>
          <option value="change-asc">Sort: Worst Performers</option>
          <option value="mcap-desc">Sort: Market Cap</option>
        </select>

        {/* View toggle */}
        <div className="flex border border-bark/15 divide-x divide-bark/15">
          <button
            onClick={() => setView('grid')}
            className={`px-2.5 py-1.5 font-mono text-[12px] transition-colors ${
              view === 'grid' ? 'bg-bark text-mist' : 'bg-mist text-bark/40 hover:text-bark'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
          </button>
          <button
            onClick={() => setView('table')}
            className={`px-2.5 py-1.5 font-mono text-[12px] transition-colors ${
              view === 'table' ? 'bg-bark text-mist' : 'bg-mist text-bark/40 hover:text-bark'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
        </div>

        {/* Refresh */}
        <button
          onClick={() => fetchAllData()}
          disabled={status === 'loading'}
          className="border border-bark/15 py-1.5 px-3 font-mono text-[11px] uppercase tracking-tight text-bark/50 hover:text-bark hover:border-bark/40 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Refresh
        </button>
      </div>

      {/* Grid view */}
      {view === 'grid' && (
        <div>
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-bark/40">
              <p className="font-mono text-[13px] uppercase tracking-tight">No matches</p>
              <p className="text-[14px] mt-1">Try a different search or filter.</p>
            </div>
          ) : (
            <GridView
              companies={filtered}
              stockData={stockData}
              sparkData={sparkData}
              sort={sort}
            />
          )}
        </div>
      )}

      {/* Table view */}
      {view === 'table' && (
        <div className="overflow-x-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-bark/40">
              <p className="font-mono text-[13px] uppercase tracking-tight">No matches</p>
              <p className="text-[14px] mt-1">Try a different search or filter.</p>
            </div>
          ) : (
            <TableView companies={filtered} stockData={stockData} sparkData={sparkData} />
          )}
        </div>
      )}

      {/* Disclaimer */}
      <div className="mt-10 pt-6 border-t border-bark/10 text-center">
        <p className="font-mono text-[11px] text-bark/30 uppercase tracking-tight">
          Data via ASX/Markit & Yahoo Finance. Prices may be delayed. Not financial advice.
        </p>
        <p className="font-mono text-[11px] text-bark/30 uppercase tracking-tight mt-1">
          Curated with a sovereign-capability thesis.{' '}
          <a href="https://asx.com.au" target="_blank" rel="noopener noreferrer" className="text-coast/60 hover:text-coast">
            ASX.com.au
          </a>
        </p>
      </div>
    </div>
  );
}

// ─── Stat Card ───────────────────────────────────────────────

function StatCard({
  label,
  value,
  accent,
  variant,
}: {
  label: string;
  value: string;
  accent?: boolean;
  variant?: 'up' | 'down';
}) {
  let valueClass = 'text-bark';
  if (accent) valueClass = 'text-coast';
  if (variant === 'up') valueClass = 'text-[#45a832]';
  if (variant === 'down') valueClass = 'text-clay';

  return (
    <div className="bg-mist border border-bark/10 p-3">
      <div className="font-mono text-[10px] uppercase tracking-wide text-bark/40">{label}</div>
      <div className={`font-mono text-[22px] font-bold mt-0.5 leading-tight ${valueClass}`}>
        {value}
      </div>
    </div>
  );
}

// ─── Sector filter button ────────────────────────────────────

function SectorButton({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`py-1.5 px-3 font-mono text-[11px] uppercase tracking-tight border transition-colors whitespace-nowrap ${
        active
          ? 'bg-bark text-mist border-bark'
          : 'bg-transparent text-bark/50 border-bark/15 hover:border-bark/40 hover:text-bark'
      }`}
    >
      {label}
    </button>
  );
}

// ─── Grid View ───────────────────────────────────────────────

function GridView({
  companies,
  stockData,
  sparkData,
  sort,
}: {
  companies: TrackerCompany[];
  stockData: Record<string, QuoteData>;
  sparkData: Record<string, number[]>;
  sort: SortMode;
}) {
  const items: React.ReactNode[] = [];
  let lastSector = '';

  for (const c of companies) {
    // Sector header in sector sort mode
    if (sort === 'sector' && c.sector !== lastSector) {
      lastSector = c.sector;
      const sm = SECTOR_META[c.sector];
      const count = companies.filter((x) => x.sector === c.sector).length;
      items.push(
        <div key={`header-${c.sector}`} className="col-span-full flex items-center gap-3 pt-6 pb-2 border-b border-bark/10 first:pt-0">
          <h2 className={`font-mono text-[13px] uppercase tracking-tight font-semibold ${sm.textClass}`}>
            {sm.label}
          </h2>
          <span className="font-mono text-[11px] text-bark/30 bg-sand px-2 py-0.5">
            {count}
          </span>
        </div>,
      );
    }

    items.push(
      <CompanyCard
        key={c.ticker}
        company={c}
        quote={stockData[c.ticker]}
        spark={sparkData[c.ticker]}
      />,
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
      {items}
    </div>
  );
}

// ─── Company Card ────────────────────────────────────────────

function CompanyCard({
  company: c,
  quote: d,
  spark,
}: {
  company: TrackerCompany;
  quote?: QuoteData;
  spark?: number[];
}) {
  const sm = SECTOR_META[c.sector];
  const cls = d ? changeClass(d.changePercent) : 'flat';

  return (
    <div className="bg-mist border border-bark/10 p-4 transition-all duration-200 hover:border-bark/25 hover:-translate-y-0.5 hover:shadow-md group">
      {/* Top: ticker + badge */}
      <div className="flex justify-between items-start mb-1.5">
        <span className="font-mono text-[15px] font-bold text-bark tracking-tight">{c.ticker}</span>
        <span
          className={`font-mono text-[10px] uppercase tracking-wide font-semibold px-2 py-0.5 ${sm.bgClass} ${sm.textClass}`}
        >
          {sm.shortLabel}
        </span>
      </div>

      {/* Name */}
      <div className="text-[13px] text-bark/50 mb-3 line-clamp-1">{c.name}</div>

      {/* Price data or delisted */}
      {c.delisted ? (
        <div className="font-mono text-[12px] text-bark/30 italic">Delisted / Ticker changed</div>
      ) : d ? (
        <>
          <div className="flex items-baseline gap-2.5 mb-0.5">
            <span className="font-mono text-[24px] font-bold text-bark leading-none">
              {fmtPrice(d.price)}
            </span>
            <span
              className={`font-mono text-[12px] font-semibold px-1.5 py-0.5 ${
                cls === 'up'
                  ? 'bg-gumleaf/10 text-[#45a832]'
                  : cls === 'down'
                    ? 'bg-clay/10 text-clay'
                    : 'bg-bark/5 text-bark/40'
              }`}
            >
              {fmtChange(d.changePercent)}
            </span>
          </div>

          {/* Sparkline */}
          {spark && spark.length > 1 && (
            <div className="h-[36px] mt-2 mb-3 opacity-80">
              <Sparkline data={spark} color={sm.sparkColor} />
            </div>
          )}

          {/* Meta grid */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px]">
            <MetaRow label="Mkt Cap" value={fmtMcap(d.marketCap)} />
            <MetaRow label="Volume" value={fmtVol(d.volume)} />
            <MetaRow label="52w High" value={fmtPrice(d.high52)} />
            <MetaRow label="52w Low" value={fmtPrice(d.low52)} />
          </div>
        </>
      ) : (
        <div className="font-mono text-[12px] text-bark/30 italic">Awaiting market data...</div>
      )}

      {/* Description */}
      <div className="text-[11px] text-bark/35 mt-3 pt-3 border-t border-bark/8 line-clamp-3 leading-relaxed">
        {c.desc}
      </div>
    </div>
  );
}

// ─── Meta row (label/value pair) ─────────────────────────────

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-bark/30 font-mono">{label}</span>
      <span className="text-bark/60 font-mono font-medium">{value}</span>
    </div>
  );
}

// ─── Table View ──────────────────────────────────────────────

function TableView({
  companies,
  stockData,
  sparkData,
}: {
  companies: TrackerCompany[];
  stockData: Record<string, QuoteData>;
  sparkData: Record<string, number[]>;
}) {
  return (
    <table className="w-full text-[13px]">
      <thead>
        <tr className="border-b-2 border-bark/15">
          {['Ticker', 'Company', 'Sector', 'Price', 'Change', 'Change %', 'Market Cap', 'Volume', '52w Range', 'Chart'].map(
            (h) => (
              <th
                key={h}
                className="text-left py-2.5 px-3 font-mono text-[10px] uppercase tracking-wide text-bark/40 font-semibold whitespace-nowrap"
              >
                {h}
              </th>
            ),
          )}
        </tr>
      </thead>
      <tbody>
        {companies.map((c) => {
          const d = stockData[c.ticker];
          const spark = sparkData[c.ticker];
          const sm = SECTOR_META[c.sector];
          const cls = d ? changeClass(d.changePercent) : 'flat';

          const changeColor =
            cls === 'up' ? 'text-[#45a832]' : cls === 'down' ? 'text-clay' : 'text-bark/40';

          return (
            <tr
              key={c.ticker}
              className={`border-b border-bark/8 hover:bg-sand/50 transition-colors ${c.delisted ? 'opacity-40' : ''}`}
            >
              <td className="py-2 px-3 font-mono font-bold text-bark">{c.ticker}</td>
              <td className="py-2 px-3 text-bark/60 max-w-[200px] truncate" title={c.name}>
                {c.name}
                {c.delisted && (
                  <span className="text-bark/30 italic text-[11px] ml-1">(delisted)</span>
                )}
              </td>
              <td className="py-2 px-3">
                <span
                  className={`font-mono text-[10px] uppercase tracking-wide font-semibold px-1.5 py-0.5 ${sm.bgClass} ${sm.textClass}`}
                >
                  {sm.shortLabel}
                </span>
              </td>
              <td className="py-2 px-3 font-mono text-bark">
                {c.delisted ? '\u2014' : d ? fmtPrice(d.price) : '\u2014'}
              </td>
              <td className={`py-2 px-3 font-mono ${changeColor}`}>
                {c.delisted
                  ? '\u2014'
                  : d
                    ? `${(d.change ?? 0) >= 0 ? '+' : ''}${d.change?.toFixed(3) ?? '\u2014'}`
                    : '\u2014'}
              </td>
              <td className={`py-2 px-3 font-mono ${changeColor}`}>
                {c.delisted ? '\u2014' : d ? fmtChange(d.changePercent) : '\u2014'}
              </td>
              <td className="py-2 px-3 font-mono text-bark/60">
                {c.delisted ? '\u2014' : d ? fmtMcap(d.marketCap) : '\u2014'}
              </td>
              <td className="py-2 px-3 font-mono text-bark/60">
                {c.delisted ? '\u2014' : d ? fmtVol(d.volume) : '\u2014'}
              </td>
              <td className="py-2 px-3 font-mono text-bark/50 text-[11px]">
                {c.delisted
                  ? '\u2014'
                  : d?.low52
                    ? `${fmtPrice(d.low52)} \u2013 ${fmtPrice(d.high52)}`
                    : '\u2014'}
              </td>
              <td className="py-2 px-3 w-[80px] h-[24px]">
                {!c.delisted && spark && spark.length > 1 ? (
                  <div className="w-[80px] h-[24px]">
                    <Sparkline data={spark} color={sm.sparkColor} />
                  </div>
                ) : (
                  '\u2014'
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
