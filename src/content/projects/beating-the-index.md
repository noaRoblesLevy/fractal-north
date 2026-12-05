---
title: 'Four pre-registered searches for an S&P beater'
description: >-
  Can a portfolio beat the S&P 500 with a maximum drawdown near 20%? Four
  studies, each with its rules fixed before the data was touched. The honest
  answer so far is no.
stack: ['Python', 'pandas', 'yfinance', 'Binance and Bybit data']
status: 'completed'
code: 'private'
date: 2026-11-07
featured: false
---

## The question

Beat the S&P 500 on return while keeping the worst drawdown around 20%. Every
study below had a written pre-registration (universe, rules, selection
criterion and holdout) before any result existed.

## Results

| Study | What was tested | Outcome |
|---|---|---|
| ETF portfolios | 13 ETFs, 2002 to 2026: moving-average filters, risk parity, trend following and their combinations, vol-targeted to a 15% drawdown | Best: S&P plus trend, 7.8% a year, -17% drawdown, Sharpe 0.61, against 10.6%, -55% and 0.53 for the S&P. Holdout 2023 to 2026: S&P +20%, strategy +5% |
| Funding carry, 48 trials | weighting, hedging and filters for a crypto funding-carry book | Only cash-and-carry is robust, and it only earns when funding is high. Details in the [research papers](/research) |
| A portfolio of six strategies | vol-managed S&P, ETF trend, FX carry, FX trend, crypto trend, crypto cash-and-carry, plus a "recent winners" rule | Nothing met the constraint; recent winners did worse from 2017 to 2022 |
| Crypto order flow | 7 short-term signals on 23 Binance perps at 7 bps per side | Nothing profitable after costs. One-hour order-flow continuation has a gross Sharpe near 1, also in the holdout, but only breaks even at 0.1 to 0.2 bps per side |

## What I take from it

Within a 20% drawdown, the only robust gains came from risk control
(vol-managed exposure, trend filters), not from extra return. A rule of thumb
explains why: return is roughly cash plus volatility times Sharpe, so a low
drawdown cap with a Sharpe near 0.6 cannot reach equity-like returns.
