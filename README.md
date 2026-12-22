# ✨ AUREQYN — Clanker Signal Observatory

### Every launch leaves a signal. Aureqyn reads it.

**Aureqyn is the signal observatory for Clanker on Base (8453).**
Fresh launches the minute they land, the pools actually pulling volume, and a
transparent research score for any contract you paste — before you ape, not after.

🌐 **Live site:** [aureqyn.app](https://aureqyn.app)

---

## 🔭 Features

### Live Clanker feed
- Fresh launches, top volume, gainers, most liquid, most traded and watchlist tabs
- Safer / Fresh / Green filters, search, score pills and NEW IN FEED badges
- Real token images, one-tap copy CA, chart links and CSV export
- Auto-refresh every 30 seconds, with pause

### Market Pulse
- Live 0–100 launchpad score with a transparent formula
- Buy/sell pressure and volume breakdown by pool
- Volume heatmap and fastest movers (5m / 1h)

### Token Intel
- Paste any contract address for a 0–100 research score, grade A–F
- A written reason for every factor — never a bare number
- Multi-timeframe momentum chips and a real GeckoTerminal price chart (24h / 48h / 30d)
- Recently analysed history, copy-summary, and one-tap watch / compare / simulate / alert
- Bundle and sniper signals are labelled as estimates

### Trader tools
- Side-by-side token comparison
- Price-impact simulator and market-cap what-if
- Session watchlist and price alerts checked on every refresh

### Wallet
- Connect wallet with automatic switch to Base (8453)

## 🛰️ Data sources

Trending pools and the newest launches come from the **Clanker API** on Base
(via the same-origin `/api/feed` proxy, since Clanker has no CORS), enriched
by **GeckoTerminal** (network: base) and **DexScreener** market data. If a
feed is unavailable, Aureqyn says so honestly instead of showing stale numbers.

## 🪙 $AUREQYN

**$AUREQYN has no official contract address yet.**

> ⚠️ **Anti-fake notice:** $AUREQYN has not launched. There is no official
> contract address anywhere yet — any CA claiming to be AUREQYN today is a
> copycat. The official CA will be published here and on
> [aureqyn.app](https://aureqyn.app) at launch.

## 🚀 Run it

The site is a single self-contained `index.html` plus two read-only
serverless proxies (`api/feed.js`, `api/token.js`) for the Clanker API —
no build step. Deploy on Vercel so `/api/*` runs; opening the file directly
still works, with the live feed honestly unavailable if Clanker blocks CORS.

```bash
# open it directly, or serve the folder:
npx serve .
```

---

*Research before you ape. Aureqyn is watching Clanker so you don't trade blind.*
