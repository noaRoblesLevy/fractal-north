---
title: 'Basis-grid shadow ledgers'
description: >-
  A two-leg basis strategy rebuilt from an open-source sample, backtested, and
  then run as eight paper ledgers on live one-second data with pass criteria
  fixed in advance.
stack: ['Python', 'Hyperliquid WebSocket', 'pandas', 'Google Cloud e2-micro', 'systemd']
status: 'active'
code: 'private'
date: 2026-11-27
featured: true
---

## The idea

Buy a perpetual future when it is unusually cheap against a reference price for
the same asset, sell it when it is unusually expensive, and hedge every fill
straight away. What is left is the **basis**, the gap between the two prices,
and a grid of levels that trades its mean reversion.

The starting point is the sample strategy `hyperliquid_xyz-jpy_vs_mt5_usdjpy`
from the open-source engine [atjte](https://github.com/atj-khactu/atjte): the
Hyperliquid perp `xyz:JPY` against USDJPY at an MT5 broker. I ported its rules
(grid around a centre of -0.05, step 0.04, two levels per side, take profit
0.05, entries may take liquidity, exits are maker only)
into a streaming ledger that also models fees, funding, the MT5 lot step and
the risk switches.

## What the backtest said

On Hyperliquid trade candles against a Yahoo mid price, the grid made money
**only** with the reduced HIP-3 growth-mode fees (about 0.9 bp taker and 0.3 bp
maker): +0.055%, +0.090% and +0.098% a day on the capital of one grid level, on
1, 5 and 15 minute bars. Break-even
sits near 2.7 bps of taker plus maker fees, so the standard schedule loses at
every resolution.

That result is weak evidence. Candle data adds timing noise between the two
legs, and noise around a fixed level looks exactly like mean reversion. The
backtest filled taker entries 0.007 to 0.016 better than their level, which
does not happen live. So the real test is a forward one.

## The shadow ledgers

A recorder on a small Google Cloud VM stores the order book, trades, oracle
price and funding every second over the Hyperliquid WebSocket. Every ten
minutes the recordings are replayed through the same ledger code as the
backtest. Besides the original pair, seven variants run side by side:
maker-only entries, a rolling grid centre, a Brent pair with a guard around
contract rolls, and four pairs of two perps on the same stock listed on two
HIP-3 exchanges (xyz and io).

**Pass criteria, written down before the first live day:** after 20 FX trading
days, net PnL above zero in the conservative ledger, the realised basis no more
than 0.005 worse than the level on average, and the daily loss switch never
hit.

Current numbers are on the [ledgers page](/ledgers). The verdict comes at the
end of December 2026; until then the table is a progress report, not a result.
