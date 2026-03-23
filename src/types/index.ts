/**
 * Represents a vault's core identifying information.
 */
export interface Vault {
  id: string;
  name: string;
  protocol: string;
  asset: string;
  address: string;
  riskTier?: 'SAFE' | 'MEDIUM' | 'RISKY'; // Used for AI Portfolio Mode classification
}

/**
 * Metric data for a vault used in scoring.
 */
export interface VaultMetrics {
  apy: number; // totalApy from Bonzo (supply + reward)
  volatility: number; // annualised standard deviation of price returns
  tvl: number; // Total Value Locked in USD
  utilization: number; // Utilization rate (0 to 1)
  capitalOutflows: number; // Recent capital outflows in USD
  trendMomentum: number; // linear regression slope (-1 to 1)
  exitCost: number; // Gas + unstaking penalties in %
}

/**
 * The breakdown of contributions to the final score.
 */
export interface ScoreBreakdown {
  apyContribution: number;
  volatilityPenalty: number;
  liquidityPenalty: number;
  exitPenalty: number; // NEW: Explicit tracking of exit cost drag
  momentumBonus: number;
}

/**
 * Output of the scoring engine for a single vault.
 */
export interface VaultScore {
  vaultId: string;
  score: number;
  metrics: VaultMetrics;
  breakdown?: ScoreBreakdown;
}

/**
 * Dynamic weights for the scoring algorithm.
 */
export interface ScoringWeights {
  apy: number;
  volatility: number;
  liquidityRisk: number;
  exitCost: number; // NEW
  trendMomentum: number;
}

/**
 * The output of the decision engine.
 */
export interface DecisionOutput {
  action: 'REALLOCATE' | 'HOLD' | 'PORTFOLIO_REBALANCE';
  from: string | null;
  to: string | null;
  reason: string;
  score_difference: number;
  confidence: number;
  expectedApyGain: number;
  reasoning: string[];
  portfolioAllocation?: { [vaultName: string]: number }; // Percentage map e.g. { "Vault A": 60, "Vault B": 40 }
}
