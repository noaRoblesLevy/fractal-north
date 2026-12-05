---
title: 'Macro terminal and ledger tracker'
description: >-
  A free, Bloomberg-style terminal for top-down trading: macro regime, rate
  differentials, positioning, calendar, cross-asset monitor and news, next to a
  tracker for every paper ledger I run.
stack: ['Python', 'Flask', 'pandas', 'FRED', 'CFTC COT', 'yfinance']
status: 'active'
code: 'private'
date: 2026-12-03
featured: true
image: '/figures/projects/terminal.png'
---

## Why

Top-down trading starts with the macro picture, then a bias per market, and
only then a chart. The data for that is public but scattered over a dozen
sites. This terminal puts it on one screen, from free sources only.

![The terminal overview: news, risk sentiment, currency strength, central banks, macro bias and a cross-asset monitor](/figures/projects/terminal.png)

## What is on the screen

- **Macro regime** from growth and inflation momentum (FRED), with 23
  indicators and the policy rates of eight central banks.
- **Macro bias per market**: a weekly score built from the rate differential,
  the US 10-year yield, the regime, and COT positioning as a brake when a side
  is already crowded. It is a bias, not an entry signal.
- **Risk sentiment** from VIX, credit spreads, S&P momentum and AUD/JPY, as a
  one-year percentile.
- **Currency strength** of eight currencies against their average, an economic
  calendar, CFTC positioning, crypto funding rates and a filtered news feed.
- A **daily brief** button that writes the day's picture to my research notes.

## The ledger tracker

The same app lists every paper ledger I run, with PnL, drawdown, a sparkline
and a freshness check on the data, so a stalled recorder is visible at once.

![The ledger tracker with the basis-grid shadow ledgers](/figures/projects/ledger-tracker.png)

The basis-grid results it tracks are summarised on the [ledgers page](/ledgers).
