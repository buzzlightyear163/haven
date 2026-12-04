// /api/jup?q=<mint,mint,...|ticker> — Jupiter token search, used when the browser can't reach Jupiter directly.
module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  const q = String((req.query && req.query.q) || "").slice(0, 2000);
  if (!q) return res.status(400).json({ error: "q missing" });
  try {
    const r = await fetch("https://lite-api.jup.ag/tokens/v2/search?query=" + encodeURIComponent(q), { headers: { accept: "application/json" } });
    if (!r.ok) throw new Error("jupiter " + r.status);
    const arr = await r.json();
    const out = (Array.isArray(arr) ? arr : []).map(t => {
      const s = t.stats24h || {};
      return { id: t.id, sym: t.symbol, name: t.name, liq: t.liquidity || 0, vol: (s.buyVolume || 0) + (s.sellVolume || 0), ch24: s.priceChange ?? null, usd: t.usdPrice ?? null,
        verified: !!t.isVerified, organic: t.organicScoreLabel || "", launchpad: t.launchpad || "", holders: t.holderCount || 0, mcap: t.mcap || 0 };
    });
    res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate=120");
    res.status(200).json(out);
  } catch (e) { res.status(502).json({ error: String(e.message || e) }); }
};
