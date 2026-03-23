import { Vault, VaultScore, DecisionOutput } from '../types';
import { calculateConfidence } from '../lib/helpers';

/**
 * Evaluates vaults to make an autonomous capital allocation decision across multiple intents.
 */
export function evaluateReallocation(
  currentVault: Vault | null,
  currentScore: VaultScore | null,
  candidateVaults: Vault[],
  candidateScores: VaultScore[],
  intent: 'yield_max' | 'balanced_portfolio' = 'yield_max'
): DecisionOutput {
  
  if (!candidateVaults.length || !candidateScores.length) {
    return {
      action: 'HOLD',
      from: null, to: null, reason: 'No candidates',
      score_difference: 0, confidence: 1.0, expectedApyGain: 0, reasoning: []
    };
  }

  const sortedScores = [...candidateScores].sort((a,b) => b.score - a.score);
  const bestScoreObj = sortedScores[0];
  const bestVault = candidateVaults.find(v => v.id === bestScoreObj.vaultId)!;

  const currentVal = currentScore ? currentScore.score : -Infinity;
  const bestVal = bestScoreObj.score;
  const scoreDiff = currentScore ? (bestVal - currentVal) : bestVal;
  const apyGain = currentScore ? (bestScoreObj.metrics.apy - currentScore.metrics.apy) : bestScoreObj.metrics.apy;
  
  const pseudoRisk = (bestScoreObj.metrics.tvl > 0) ? (1000000 / bestScoreObj.metrics.tvl) : 100;
  const confidence = Number(calculateConfidence(bestScoreObj.metrics.volatility, pseudoRisk).toFixed(2));

  // Portfolio Mode Logic (Multi-Vault Allocation based on Intent)
  if (intent === 'balanced_portfolio') {
    const safeVaults = sortedScores.filter(s => candidateVaults.find(v => v.id === s.vaultId)?.riskTier === 'SAFE');
    const mediumVaults = sortedScores.filter(s => candidateVaults.find(v => v.id === s.vaultId)?.riskTier === 'MEDIUM');
    const riskyVaults = sortedScores.filter(s => candidateVaults.find(v => v.id === s.vaultId)?.riskTier === 'RISKY');

    const topSafe = safeVaults[0];
    const topMedium = mediumVaults[0];
    const topRisky = riskyVaults[0];

    const allocation: { [vaultName: string]: number } = {};
    if (topSafe) allocation[candidateVaults.find(v => v.id === topSafe.vaultId)!.name] = 60;
    if (topMedium) allocation[candidateVaults.find(v => v.id === topMedium.vaultId)!.name] = 30;
    if (topRisky) allocation[candidateVaults.find(v => v.id === topRisky.vaultId)!.name] = 10;

    return {
      action: 'PORTFOLIO_REBALANCE',
      from: currentVault?.name || 'Cash',
      to: 'Multi-Vault Portfolio',
      reason: 'Rebalancing across Risk Tiers based on User Intent',
      score_difference: Number(scoreDiff.toFixed(2)),
      confidence,
      expectedApyGain: Number(apyGain.toFixed(2)),
      reasoning: [
        `User intent detected as 'balanced_portfolio' (Portfolio Mode).`,
        `Dividing capital: 60% Safe, 30% Medium, 10% Risky/High-Yield.`,
        `Selected optimal vaults per tier dynamically to maximize risk-adjusted blended utility.`
      ],
      portfolioAllocation: allocation
    };
  }

  // Standard Smart Reallocation Logic (Yield Max)
  if (currentVault && currentScore) {
    if (bestVal > currentVal + 5) { // Threshold check
      return {
        action: 'REALLOCATE',
        from: currentVault.name,
        to: bestVault.name,
        reason: 'Higher scoring alternative found surpassing threshold',
        score_difference: Number(scoreDiff.toFixed(2)),
        confidence,
        expectedApyGain: Number(apyGain.toFixed(2)),
        reasoning: [
          `Target vault offers ${bestScoreObj.metrics.apy}% APY vs current ${currentScore.metrics.apy}%`,
          `Score delta is ${scoreDiff.toFixed(2)} (> 5.0 parameter threshold)`
        ]
      };
    } else {
      return {
        action: 'HOLD',
        from: currentVault.name,
        to: null,
        reason: 'Delta below minimum structural threshold required to offset gas/exit costs',
        score_difference: Number(scoreDiff.toFixed(2)),
        confidence,
        expectedApyGain: 0,
        reasoning: [
          `Highest scoring alternative (${bestVault.name}) improves score by only ${scoreDiff.toFixed(2)}.`,
          `Maintaining current positional allocation to avoid unnecessary interaction overhead.`
        ]
      };
    }
  }

  // Initial Allocation
  return {
    action: 'REALLOCATE',
    from: null,
    to: bestVault.name,
    reason: 'Initial allocation resolving to absolute maximum risk/return utility',
    score_difference: Number(scoreDiff.toFixed(2)),
    confidence,
    expectedApyGain: Number(apyGain.toFixed(2)),
    reasoning: [`System routing capital directly to ${bestVault.name}`]
  };
}
