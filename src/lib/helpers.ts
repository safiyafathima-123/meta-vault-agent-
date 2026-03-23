/**
 * Returns whether to use mock data based on AGENT_MODE.
 * @returns boolean True if in demo mode or AGENT_MODE is not set to production
 */
export function isDemoMode(): boolean {
  // If AGENT_MODE is not explicitly set, default to demo to ensure it works without credentials
  return process.env.AGENT_MODE === 'demo' || !process.env.AGENT_MODE;
}

/**
 * Calculates liquidity risk based on TVL, utilization, and outflows.
 * Rule: inverse of TVL, penalised by high utilization and capital outflows.
 * 
 * @param tvl Total value locked in USD
 * @param utilization Utilization rate (0 to 1)
 * @param outflows Recent capital outflows in USD
 * @returns Liquidity risk score (normalized loosely around 0-100+)
 */
export function calculateLiquidityRisk(tvl: number, utilization: number, outflows: number): number {
  if (tvl <= 0) return 100; // max risk
  
  // Inverse of TVL (scaled so 1M TVL = 1 base risk)
  let risk = 1000000 / tvl; 
  
  // Penalized by high utilization (> 80%)
  if (utilization > 0.8) {
    risk += (utilization - 0.8) * 50;
  }
  
  // Penalized by capital outflows relative to TVL
  if (outflows > 0) {
    risk += (outflows / tvl) * 100;
  }
  
  return risk;
}

/**
 * Calculates a confidence score based on volatility and risk.
 * @param volatility Volatility metric
 * @param liquidityRisk Liquidity risk metric
 * @returns Confidence score between 0 and 1
 */
export function calculateConfidence(volatility: number, liquidityRisk: number): number {
  const penalty = (volatility * 0.5) + (Math.min(liquidityRisk, 100) / 200);
  const confidence = 1 - penalty;
  return Math.max(0, Math.min(1, confidence));
}
