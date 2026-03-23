# Meta-Vault Intelligence Agent — Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                      NEXT.JS FRONTEND                           │
│  Landing  │  Dashboard  │  Simulation  │  Explainability        │
└────────────────────────┬────────────────────────────────────────┘
                         │ REST polling / WebSocket
┌────────────────────────▼────────────────────────────────────────┐
│                    NEXT.JS API ROUTES                           │
│  /api/agent/state   /api/vaults   /api/oracle                   │
└────────────────────────┬────────────────────────────────────────┘
                         │ imports
┌────────────────────────▼────────────────────────────────────────┐
│                     AGENT ENGINE (Node)                         │
│                                                                 │
│  main/loop.ts  ←──── cron schedule (30s default)               │
│       │                                                         │
│       ├──► api/bonzo.ts       Fetch vault APY/TVL               │
│       ├──► api/mirrorNode.ts  On-chain balance verification     │
│       ├──► api/oracle.ts      USD price feeds                   │
│       │                                                         │
│       ├──► engine/scoring.ts  Multi-factor vault scoring        │
│       ├──► engine/decision.ts Allocation decision engine        │
│       │                                                         │
│       └──► execution/hedera.ts  Submit Hedera SDK transactions  │
└─────────────────────────────────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────────┐
│                     HEDERA NETWORK                              │
│   Bonzo Finance Vault Contracts  │  Mirror Node REST API        │
└─────────────────────────────────────────────────────────────────┘
```

## Module Responsibilities

| Module | File | Responsibility |
|--------|------|---------------|
| Data — Vaults   | `src/api/bonzo.ts`      | Fetch live APY, TVL, utilization from Bonzo Finance API |
| Data — Chain    | `src/api/mirrorNode.ts` | Query Hedera Mirror Node for balances & tx history |
| Data — Prices   | `src/api/oracle.ts`     | Aggregate USD prices from Supra / Pyth / CoinGecko |
| Engine — Score  | `src/engine/scoring.ts` | Compute weighted risk-adjusted score per vault |
| Engine — Decide | `src/engine/decision.ts`| Choose HOLD / REBALANCE / ENTER / EXIT with anti-churn |
| Execution       | `src/execution/hedera.ts` | Sign & submit Hedera SDK contract calls |
| Orchestration   | `src/main/loop.ts`      | Cron loop, state management, WebSocket broadcast |
| Frontend        | `src/app/`              | Next.js pages: landing, dashboard, simulation, explainability |

## Scoring Formula

```
totalScore = 0.35 × apyScore
           + 0.30 × (100 − riskScore)   ← inverted: safer = higher
           + 0.15 × liquidityScore
           + 0.12 × stabilityScore
           + 0.08 × momentumScore
```

All weights are configurable via the Simulation page UI.

## Anti-Churn Rules

1. **Minimum score delta**: score gap must exceed 8 points to trigger rebalance
2. **Minimum position size**: rebalance only if USD amount > $100 (configurable)
3. **Gas profitability check**: expected APY gain × capital > estimated gas cost

## Data Flow

```
[Bonzo API] ──► fetchVaults()
[Oracle]    ──► fetchPrices()
                    │
                    ▼
              recordApy()   ← APY ring buffer (48 entries, ~24h)
                    │
                    ▼
            scoreAllVaults()  ← 5 sub-scores
                    │
                    ▼
             makeDecision()   ← HOLD / REBALANCE / ENTER / EXIT
                    │
              action != HOLD?
                    │
                    ▼
           executeDecision()  ← withdraw() + deposit()
                    │
                    ▼
          [Hedera Network]    ← ContractExecuteTransaction
```
