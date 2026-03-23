# 🧠 Meta-Vault Intelligence Agent

> Autonomous DeFi capital allocation across Bonzo Finance vaults on Hedera — with full explainability.

---

## What It Does

The Meta-Vault Agent continuously monitors all Bonzo Finance vaults on Hedera, scores them using a multi-factor risk-adjusted model, decides whether to rebalance capital, and executes transactions autonomously via the Hedera SDK — all while logging every reasoning step for full auditability.

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment
```bash
cp .env.example .env.local
# Edit .env.local — leave AGENT_MODE=demo to run without credentials
```

### 3. Start the Next.js frontend
```bash
npm run dev
# Open http://localhost:3000
```

### 4. (Optional) Run the agent loop in a separate terminal
```bash
npm run agent:demo
```

---

## Project Structure

```
src/
├── api/               ← External data fetchers
│   ├── bonzo.ts       ← Bonzo Finance vault data
│   ├── mirrorNode.ts  ← Hedera Mirror Node (on-chain)
│   └── oracle.ts      ← Price feeds (Supra / CoinGecko)
│
├── engine/            ← Core AI logic (no side effects)
│   ├── scoring.ts     ← Multi-factor vault scoring
│   └── decision.ts    ← Allocation decision maker
│
├── execution/         ← Blockchain interaction
│   └── hedera.ts      ← Hedera SDK tx executor
│
├── main/              ← Agent orchestration
│   └── loop.ts        ← Cron-driven agent loop
│
├── lib/               ← Shared utilities
│   ├── utils.ts       ← Formatters, helpers
│   └── mockData.ts    ← Demo data for UI
│
├── types/             ← TypeScript type definitions
│   └── index.ts
│
├── hooks/             ← React data hooks
│   ├── useAgentState.ts
│   └── useVaults.ts
│
├── components/        ← UI components
│   ├── dashboard/     ← Agent dashboard widgets
│   └── ui/            ← Base primitives
│
└── app/               ← Next.js pages & API routes
    ├── page.tsx              → Landing page (/)
    ├── dashboard/page.tsx    → Live dashboard (/dashboard)
    ├── simulation/page.tsx   → Demo runner (/simulation)
    ├── explainability/page.tsx → AI reasoning panel
    └── api/                  → REST endpoints
        ├── agent/route.ts
        ├── vaults/route.ts
        └── oracle/route.ts
```

---

## Module Responsibilities

| Module | Role |
|--------|------|
| `api/bonzo.ts` | Fetches vault APY, TVL, utilization from Bonzo Finance API |
| `api/mirrorNode.ts` | Queries Hedera Mirror Node for account balances & tx history |
| `api/oracle.ts` | Aggregates USD prices from Supra / Pyth / CoinGecko |
| `engine/scoring.ts` | Scores 0–100 per vault using 5 weighted sub-scores |
| `engine/decision.ts` | Compares current vs best vault; applies anti-churn rules |
| `execution/hedera.ts` | Signs & submits contract calls using @hashgraph/sdk |
| `main/loop.ts` | Orchestrates full cycle every 30s; broadcasts state updates |

---

## Scoring Model

```
totalScore = 0.35 × apyScore
           + 0.30 × (100 - riskScore)   ← inverted: safer = higher
           + 0.15 × liquidityScore
           + 0.12 × stabilityScore
           + 0.08 × momentumScore
```

A rebalance only fires when `scoreDelta ≥ 8 pts` and `positionSize ≥ $100`.

---

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `AGENT_MODE` | `demo` | `demo` = simulated txs, `live` = real Hedera |
| `HEDERA_NETWORK` | `testnet` | `mainnet` or `testnet` |
| `HEDERA_OPERATOR_ID` | — | Your account ID (0.0.XXXXX) |
| `HEDERA_OPERATOR_KEY` | — | DER-encoded private key |
| `BONZO_API_URL` | Bonzo API | Vault data endpoint |
| `ORACLE_PROVIDER` | `coingecko` | `supra`, `pyth`, or `coingecko` |
| `AGENT_LOOP_INTERVAL_MS` | `30000` | Scan frequency |
| `AGENT_MIN_REBALANCE_USD` | `100` | Anti-churn min position |
| `AGENT_MAX_SLIPPAGE_BPS` | `50` | Max slippage (0.5%) |

---

## Tech Stack

- **Next.js 14** — App Router, server components, API routes
- **TypeScript** — End-to-end type safety
- **Tailwind CSS** — Utility styling with custom vault/hedera tokens
- **Framer Motion** — Animations and micro-interactions
- **Recharts** — APY charts and radar score visualizations
- **@hashgraph/sdk** — Hedera transaction signing & submission
- **node-cron** — Agent loop scheduling
- **pino** — Structured agent logging
- **axios** — HTTP client for external APIs
- **zod** — Runtime schema validation

---

## Pages

| URL | Description |
|-----|-------------|
| `/` | Landing page — architecture overview |
| `/dashboard` | Live agent state, portfolio, vault table |
| `/simulation` | Run the full agent loop in your browser |
| `/explainability` | Scoring model breakdown + radar charts |

---

## Next Steps (Phase 2)

- [ ] WebSocket broadcast from agent loop to dashboard
- [ ] Persistent state in PostgreSQL / Redis
- [ ] Historical performance tracking
- [ ] Multi-strategy portfolio (not just single best vault)
- [ ] Hedera mainnet integration + real Bonzo contract ABIs
- [ ] Risk parameter tuning UI
- [ ] Telegram / email alerts on rebalance events
