// Proxy Yahoo Finance v8 chart API for a single ASX ticker (bypasses CORS)
// GET /api/tracker/chart/:ticker

const YAHOO_API = 'https://query2.finance.yahoo.com/v8/finance/chart';

const HEADERS = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Cache-Control': 'public, max-age=60',
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: HEADERS });
}

export async function onRequest(context: { request: Request; params: { ticker: string } }) {
  const ticker = context.params.ticker;

  if (!ticker || ticker.length > 6) {
    return json({ error: 'Invalid ticker' }, 400);
  }

  try {
    const symbol = `${ticker}.AX`;
    const yahooUrl = `${YAHOO_API}/${symbol}?range=1mo&interval=1d`;

    const res = await fetch(yahooUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; BuildAustraliaTracker/1.0)',
      },
    });

    if (!res.ok) {
      return json({ error: `Yahoo returned ${res.status}` }, 502);
    }

    const data: any = await res.json();

    if (!data.chart?.result?.[0]) {
      return json({ error: 'No chart data' }, 404);
    }

    const result = data.chart.result[0];
    const meta = result.meta || {};
    const closes =
      result.indicators?.quote?.[0]?.close?.filter((v: any) => v != null) || [];

    return json({
      ticker,
      price: meta.regularMarketPrice,
      high52: meta.fiftyTwoWeekHigh,
      low52: meta.fiftyTwoWeekLow,
      dayHigh: meta.regularMarketDayHigh,
      dayLow: meta.regularMarketDayLow,
      volume: meta.regularMarketVolume,
      prevClose: meta.chartPreviousClose,
      closes,
    });
  } catch (e: any) {
    return json({ error: e.message }, 500);
  }
}
