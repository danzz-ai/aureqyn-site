// Aureqyn feed proxy — Clanker API has no CORS, so the browser reads
// trending pools + newest launches through this same-origin endpoint.
// Read-only public data for Base (8453). No keys, no signing.
const CLANKER = "https://www.clanker.world/api";

async function getJson(url) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 12000);
  try {
    const res = await fetch(url, {
      signal: ctl.signal,
      headers: { accept: "application/json", "user-agent": "aureqyn-feed/1.0" },
    });
    if (!res.ok) throw new Error("upstream " + res.status);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

module.exports = async (req, res) => {
  try {
    const [trending, launches] = await Promise.all([
      getJson(CLANKER + "/tokens/trending"),
      getJson(CLANKER + "/tokens?limit=20"),
    ]);
    const rows = ((launches && launches.data) || []).filter(
      (t) => (t.chain_id == null ? 8453 : t.chain_id) === 8453
    );
    res.setHeader("cache-control", "public, s-maxage=30, stale-while-revalidate=60");
    res.status(200).json({
      trending: (trending && trending.trending) || [],
      launches: rows,
      source: "Clanker API (trending + newest launches, Base 8453)",
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(502).json({ error: "Clanker API did not answer: " + (e.message || e) });
  }
};
