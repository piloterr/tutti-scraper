// Tutti Search API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node search.mjs

const params = new URLSearchParams({
  "query": "https://www.tutti.ch/de/q/e-bike-velos/Ak6ZFLUJpa2WoYmljeWNsZXOUwMDAwA",
});

const response = await fetch(`https://api.piloterr.com/v2/tutti/search?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
