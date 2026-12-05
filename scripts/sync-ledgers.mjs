// Copies the shadow-ledger overview from the research repo into
// src/data/ledgers.json, so the site shows a dated snapshot.
//   node scripts/sync-ledgers.mjs [path/to/overview.csv]
import { readFileSync, writeFileSync } from 'node:fs';

const src =
  process.argv[2] ??
  'C:/Users/noaro/QUANT/Quant-Research/ACTIVE/basis-grid-arb/shadow/overview.csv';

// Public names and one-line descriptions. Strategies not listed here are skipped.
const META = {
  nvda_xyz_vs_io: { name: 'NVDA: xyz vs io', pair: 'Two Hyperliquid perps on NVIDIA (HIP-3 dexes xyz and io)' },
  sndk_xyz_vs_io: { name: 'SNDK: xyz vs io', pair: 'Two Hyperliquid perps on SanDisk' },
  nbis_xyz_vs_io: { name: 'NBIS: xyz vs io', pair: 'Two Hyperliquid perps on Nebius' },
  dram_xyz_vs_io: { name: 'DRAM: xyz vs io', pair: 'Two Hyperliquid perps on the DRAM ticker' },
  'hyperliquid_xyz-jpy_vs_mt5_usdjpy_sample': { name: 'JPY: sample grid', pair: 'xyz:JPY perp vs USDJPY, the original open-source sample' },
  jpy_maker: { name: 'JPY: maker-only entry', pair: 'Same pair, entries as maker orders only' },
  jpy_maker_rolling: { name: 'JPY: maker + rolling centre', pair: 'Maker entries, grid centre follows a rolling mean' },
  brent_rollguard: { name: 'Brent: roll guard', pair: 'xyz:BRENTOIL vs a Brent CFD, with a guard around contract rolls' },
};

const [head, ...rows] = readFileSync(src, 'utf8').trim().split(/\r?\n/);
const cols = head.split(',');
const ledgers = rows
  .map((r) => Object.fromEntries(r.split(',').map((v, i) => [cols[i], v])))
  .filter((r) => META[r.strategy])
  .map((r) => ({
    id: r.strategy,
    ...META[r.strategy],
    reference: r.reference,
    days: Number(r.days),
    roundTrips: Number(r.round_trips),
    pnl: Number(r.pnl_usd),
    pnlPerDay: Number(r.pnl_per_day_usd),
    maxDrawdown: Number(r.max_dd_usd),
  }))
  .sort((a, b) => b.pnlPerDay - a.pnlPerDay);

const updated = rows.map((r) => r.split(',').at(-1)).sort().at(-1);
writeFileSync(
  new URL('../src/data/ledgers.json', import.meta.url),
  JSON.stringify({ updated, capitalPerLedger: 1000, ledgers }, null, 2) + '\n',
);
console.log(`ledgers.json: ${ledgers.length} ledgers, updated ${updated}`);
