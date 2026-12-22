// Aureqyn token check — is this address a Clanker launch on Base (8453)?
// Read-only public data via the Clanker API (no CORS upstream).
const CLANKER = "https://www.clanker.world/api";
const ADDR = /^0x[0-9a-fA-F]{40}$/;

module.exports = async (req, res) => {
  const address = String((req.query && req.query.address) || "");
  if (!ADDR.test(address)) {
    res.status(400).json({ error: "address must be a 0x contract address" });
    return;
  }
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 12000);
    let data;
    try {
      const r = await fetch(CLANKER + "/tokens/search?q=" + address.toLowerCase(), {
        signal: ctl.signal,
        headers: { accept: "application/json", "user-agent": "aureqyn-feed/1.0" },
      });
      if (!r.ok) throw new Error("upstream " + r.status);
      data = await r.json();
    } finally {
      clearTimeout(timer);
    }
    const hit = ((data && data.data) || []).find(
      (t) =>
        String(t.contract_address || "").toLowerCase() === address.toLowerCase() &&
        (t.chain_id == null ? 8453 : t.chain_id) === 8453
    );
    res.setHeader("cache-control", "public, s-maxage=60, stale-while-revalidate=120");
    res.status(200).json({
      token: hit
        ? {
            contract_address: hit.contract_address,
            name: hit.name || null,
            symbol: hit.symbol || null,
            type: hit.type || null,
            pair: hit.pair || null,
            pool_address: hit.pool_address || null,
            created_at: hit.created_at || hit.deployed_at || null,
            img_url: hit.img_url || null,
          }
        : null,
      source: "Clanker API (search, Base 8453)",
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(502).json({ error: "Clanker API did not answer: " + (e.message || e) });
  }
};
