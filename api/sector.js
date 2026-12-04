// /api/sector — CoinGecko's "Quantum-Resistant" category + BTC/ETH/SOL, shaped for the page.
// "d" = % change since the datum (the NSA warning, 2 Dec 2026), from the 7-day hourly sparkline.
// Cached for 2 minutes so every visitor doesn't hit CoinGecko's free limit.
const DATUM = Date.parse("2026-12-02T00:00:00Z");
const BASE = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&sparkline=true&price_change_percentage=24h,7d";
let cache = { t: 0, body: null };

const r1 = v => v == null || isNaN(v) ? null : Math.round(v * 10) / 10;
function shape(c) {
  const s = ((c.sparkline_in_7d || {}).price || []).filter(v => v != null), last = Date.parse(c.last_updated) || Date.now();
  let i = Math.round(s.length - 1 - (last - DATUM) / 3600e3); const inWin = i >= 0; if (i < 0) i = 0;
  const base = s[i], sp = s.slice(i).filter((_, n) => n % 3 === 0).map(v => +(+v).toPrecision(4));
  sp.push(+(+c.current_price).toPrecision(4));
  return { id: c.id, s: String(c.symbol || "").toUpperCase(), n: c.name, p: c.current_price, mc: c.market_cap || 0, v: c.total_volume || 0,
    d: base ? r1((c.current_price / base - 1) * 100) : null, h: r1(c.price_change_percentage_24h_in_currency ?? c.price_change_percentage_24h), w: r1(c.price_change_percentage_7d_in_currency), sp, inWin };
}
async function get(url) {
  const r = await fetch(url, { headers: { accept: "application/json", "user-agent": "haven-site" } });
  if (!r.ok) throw new Error("coingecko " + r.status);
  return r.json();
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (cache.body && Date.now() - cache.t < 120e3) { res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=300"); return res.status(200).json(cache.body); }
  try {
    const [a, b] = await Promise.all([get(BASE + "&category=quantum-resistant&order=market_cap_desc&per_page=40"), get(BASE + "&ids=bitcoin,ethereum,solana")]);
    const ref = ["bitcoin", "ethereum", "solana"].map(id => b.find(c => c.id === id)).filter(Boolean).map(shape);
    const body = { t: Date.now(), inWin: ref[0] ? ref[0].inWin : true, ref, rows: a.map(shape), src: "coingecko" };
    cache = { t: Date.now(), body };
    res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=300");
    res.status(200).json(body);
  } catch (e) {
    if (cache.body) return res.status(200).json(Object.assign({ stale: true }, cache.body));
    res.status(502).json({ error: String(e.message || e) });
  }
};
