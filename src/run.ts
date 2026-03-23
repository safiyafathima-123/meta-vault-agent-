import { getBonzoVaultData } from './api/bonzo';
import { getLiquidityFlows } from './api/mirrorNode';
import { getOracleData } from './api/oracle';
import { calculateVaultScore } from './engine/scoring';
import { evaluateReallocation } from './engine/decision';
import { mockVaults, mockMetrics } from './lib/mockVaultData';
import { VaultScore, VaultMetrics } from './types';

process.env.AGENT_MODE = 'demo'; // Force demo mode

async function main() {
  console.log('--- META-VAULT INTELLIGENCE AGENT (DEMO MODE) ---\n');

  const scores: VaultScore[] = [];

  for (const vault of mockVaults) {
    const bonzoData = await getBonzoVaultData(vault.id);
    const flows = await getLiquidityFlows(vault.address);
    const oracleData = await getOracleData(vault.asset);

    const metrics: VaultMetrics = {
      apy: bonzoData.apy,
      tvl: bonzoData.tvl,
      utilization: bonzoData.utilization,
      capitalOutflows: flows,
      volatility: oracleData.volatility,
      trendMomentum: oracleData.trendMomentum,
      exitCost: mockMetrics[vault.id]?.exitCost || 0.1,
    };

    const score = calculateVaultScore(vault.id, metrics);
    scores.push(score);

    console.log(`[${vault.name}]`);
    console.log(`  APY: ${metrics.apy}% | TVL: $${metrics.tvl.toLocaleString()}`);
    console.log(`  Volatility: ${metrics.volatility} | Trend: ${metrics.trendMomentum}`);
    console.log(`  Final Score: ${score.score.toFixed(2)}\n`);
  }

  // Assume currently allocated to the first vault (Bonzo USDC Base)
  const currentVault = mockVaults[0];
  const currentScore = scores[0];

  console.log('--- DECISION ENGINE ---');
  console.log(`Current Allocation: ${currentVault.name} (Score: ${currentScore.score.toFixed(2)})`);
  
  const decision = evaluateReallocation(currentVault, currentScore, mockVaults, scores);

  console.log('\nDecision Output:');
  console.log(JSON.stringify(decision, null, 2));
}

main().catch(console.error);
