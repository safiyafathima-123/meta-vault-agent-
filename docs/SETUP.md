# Meta-Vault Intelligence Agent — Setup Guide

## Prerequisites

| Tool | Version | Install |
|------|---------|---------|
| Node.js | ≥ 18.17 | https://nodejs.org |
| npm | ≥ 9 | bundled with Node |

---

## Step 1 — Clone / Extract

```bash
unzip meta-vault-agent.zip
cd meta-vault-agent
```

---

## Step 2 — Install Dependencies

```bash
npm install
```

This installs ~350 packages including Next.js 14, Framer Motion, Recharts, shadcn/ui, Hedera SDK, and all agent dependencies.

---

## Step 3 — Environment Configuration

```bash
cp .env.example .env
```

### For Demo Mode (no credentials needed):
```env
AGENT_MODE=demo
HEDERA_NETWORK=testnet
```

### For Live Mode (Hedera testnet):
1. Create a free account at https://portal.hedera.com
2. Copy your Account ID and DER-encoded private key
3. Fill in `.env`:
```env
AGENT_MODE=live
HEDERA_NETWORK=testnet
HEDERA_OPERATOR_ID=0.0.XXXXXXX
HEDERA_OPERATOR_KEY=302e...your_key...
BONZO_API_URL=https://api.bonzo.finance/v1
ORACLE_PROVIDER=coingecko
```

---

## Step 4 — Run the Frontend

```bash
npm run dev
```

Open http://localhost:3000

**Pages:**
| URL | Description |
|-----|-------------|
| `/` | Landing page |
| `/dashboard` | Live agent dashboard |
| `/simulation` | Run scoring engine with custom weights |
| `/explainability` | Full decision audit trail |

---

## Step 5 (Optional) — Run the Agent Loop

The agent loop runs as a separate Node process:

```bash
# Demo mode (no credentials, simulated transactions)
npm run agent:demo

# Live mode (requires .env configured)
npm run agent:start
```

The agent will:
1. Fetch all Bonzo vaults every 30 seconds
2. Score them using the multi-factor model
3. Decide whether to rebalance
4. Execute Hedera transactions if needed
5. Log all decisions to the console

---

## Project Structure Quick Reference

```
src/
├── api/
│   ├── bonzo.ts          # Bonzo Finance vault data
│   ├── mirrorNode.ts     # Hedera Mirror Node queries
│   └── oracle.ts         # Price oracle (Supra/Pyth/CoinGecko)
├── engine/
│   ├── scoring.ts        # 5-factor vault scoring model
│   └── decision.ts       # HOLD/REBALANCE/ENTER/EXIT logic
├── execution/
│   └── hedera.ts         # Hedera SDK transaction executor
├── main/
│   └── loop.ts           # Agent orchestration loop
├── app/
│   ├── page.tsx          # Landing page
│   ├── dashboard/        # Live dashboard
│   ├── simulation/       # Simulation & backtesting
│   └── explainability/   # Decision audit panel
├── lib/
│   ├── utils.ts          # Formatters, helpers
│   └── mockData.ts       # Demo data
└── types/
    └── index.ts          # Shared TypeScript types
```

---

## Troubleshooting

**Port 3000 in use:**
```bash
npx next dev -p 3001
```

**Hedera SDK build errors:**
The SDK is Node-only. It's excluded from the Next.js browser bundle automatically via `serverComponentsExternalPackages` in `next.config.mjs`.

**TypeScript errors on first run:**
```bash
npx tsc --noEmit
```
Most type errors in scaffold stubs are expected until logic is implemented.

**Demo mode not working:**
Ensure `AGENT_MODE=demo` is set in `.env` (copy from `.env.example`).
