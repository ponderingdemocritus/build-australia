// Proxy ASX Markit API for batch stock quotes (bypasses CORS)
// GET /api/tracker/quotes?tickers=DRO,EOS,BIS,...

const ASX_API = 'https://asx.api.markitdigital.com/asx-research/1.0/companies';

const HEADERS = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Cache-Control': 'public, max-age=60',
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: HEADERS });
}

export async function onRequest(context: { request: Request }) {
  const url = new URL(context.request.url);
  const tickerParam = url.searchParams.get('tickers') || '';
  const tickers = tickerParam
    .split(',')
    .filter(Boolean)
    .slice(0, 60);

  if (!tickers.length) {
    return json({ error: 'No tickers provided' }, 400);
  }

  try {
    const results = await Promise.allSettled(
      tickers.map(async (ticker) => {
        const res = await fetch(`${ASX_API}/${ticker}/header`, {
          headers: { 'User-Agent': 'BuildAustraliaTracker/1.0' },
        });
        if (!res.ok) return { ticker, error: res.status };
        const data: any = await res.json();
        return { ticker, data: data.data };
      }),
    );

    const quotes: Record<string, any> = {};
    results.forEach((r) => {
      if (r.status === 'fulfilled' && r.value && (r.value as any).data) {
        const v = r.value as any;
        const d = v.data;
        quotes[v.ticker] = {
          price: d.priceLast,
          change: d.priceChange,
          changePercent: d.priceChangePercent,
          marketCap: d.marketCap,
          volume: d.volume,
          bid: d.priceBid,
          ask: d.priceAsk,
          sector: d.sector,
          name: d.displayName,
        };
      }
    });

    return json({ quotes, fetched: Object.keys(quotes).length, total: tickers.length });
  } catch (e: any) {
    return json({ error: e.message }, 500);
  }
}
