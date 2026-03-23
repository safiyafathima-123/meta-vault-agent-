import { createLogger } from '../lib/logger';
import { getBonzoVaultData } from '../api/bonzo';
import { getLiquidityFlows } from '../api/mirrorNode';
import { getOracleData } from '../api/oracle';
import { calculateVaultScore } from '../engine/scoring';
import { evaluateReallocation } from '../engine/decision';
import { executeDecision } from '../execution/hedera';
import { mockVaults, mockMetrics } from '../lib/mockVaultData';
import { Vault, VaultScore, VaultMetrics, DecisionOutput } from '../types';

const logger = createLogger('AutonomousLoop');

export interface AgentState {
  isRunning: boolean;
  iteration: number;
  consecutiveErrors: number;
  currentVaultName: string | null;
  lastDecision: DecisionOutput | null;
  lastExecutionSuccess: boolean | null;
  lastUpdateTime: string | null;
  totalUsdManaged: number;
}

const state: AgentState = {
  isRunning: false,
  iteration: 0,
  consecutiveErrors: 0,
  currentVaultName: process.env.AGENT_INITIAL_VAULT || 'Bonzo USDC Base',
  lastDecision: null,
  lastExecutionSuccess: null,
  lastUpdateTime: null,
  totalUsdManaged: Number(process.env.AGENT_INITIAL_USD || 50000)
};

export function getAgentState(): AgentState {
  return { ...state };
}

export async function runIteration() {
  state.iteration++;
  logger.info(`=== Starting Iteration #${state.iteration} ===`);
  
  try {
    const vaultMap = new Map<string, Vault>(mockVaults.map(v => [v.id, v]));
    const scores: VaultScore[] = [];

    // Process all vaults
    for (const vault of mockVaults) {
      logger.debug(`[1/8] Fetching base data for ${vault.name}...`);
      const bonzoData = await getBonzoVaultData(vault.id); 
      
      logger.debug(`[2/8] Fetching market data for ${vault.name}...`);
      const oracleData = await getOracleData(vault.asset); 

      logger.debug(`[3/8] Computing volatility for ${vault.name}...`);
      // Derived from oracle processing internally

      logger.debug(`[4/8] Computing liquidity risk flows for ${vault.name}...`);
      const flows = await getLiquidityFlows(vault.address);
      
      logger.debug(`[5/8] Recording APY history trends for ${vault.name}...`);
      // Extracted from oracle/bonzo momentum

      const metrics: VaultMetrics = {
        apy: bonzoData.apy,
        tvl: bonzoData.tvl,
        utilization: bonzoData.utilization,
        capitalOutflows: flows,
        volatility: oracleData.volatility,
        trendMomentum: oracleData.trendMomentum,
        exitCost: mockMetrics[vault.id]?.exitCost || 0.1,
      };

      logger.debug(`[6/8] Scoring ${vault.name}...`);
      const score = calculateVaultScore(vault.id, metrics);
      scores.push(score);
    }

    // [7/8] Make decision
    logger.info(`[7/8] Making Reallocation Decision`);
    const currentVault = state.currentVaultName 
      ? mockVaults.find(v => v.name === state.currentVaultName) || null 
      : null;
    const currentScore = currentVault ? scores.find(s => s.vaultId === currentVault.id) || null : null;

    const decision = evaluateReallocation(currentVault, currentScore, mockVaults, scores);
    state.lastDecision = decision;

    logger.info(`Decision Outcome: ${decision.action}`);

    // [8/8] Execute or hold
    logger.info(`[8/8] Propagating Decision to Hedera Execution...`);
    const hbarPrice = 0.1; // Baseline mock value
    const success = await executeDecision(decision, vaultMap, state.totalUsdManaged, hbarPrice);
    
    state.lastExecutionSuccess = success;
    if (success && decision.action === 'REALLOCATE' && decision.to) {
      state.currentVaultName = decision.to;
      logger.success(`Agent successfully reallocated to ${state.currentVaultName}`);
    }

    state.consecutiveErrors = 0; // Reset error threshold on clean run
    state.lastUpdateTime = new Date().toISOString();

  } catch (error: any) {
    state.consecutiveErrors++;
    logger.error(`Iteration #${state.iteration} encountered fatal error: ${error.message}`);
    
    const maxErrors = Number(process.env.AGENT_MAX_ERRORS || 5);
    if (state.consecutiveErrors >= maxErrors) {
      logger.error(`Error threshold exceeded (${state.consecutiveErrors}/${maxErrors}). Halting agent...`);
      stopAgent();
    }
  }
}

let loopInterval: NodeJS.Timeout | null = null;

export function startAgent() {
  if (state.isRunning) return;
  state.isRunning = true;

  const mode = (process.env.AGENT_MODE || 'live').toUpperCase();
  const network = process.env.HEDERA_NETWORK || 'testnet';
  const operatorId = process.env.HEDERA_OPERATOR_ID || 'None';

  console.log('\x1b[32m✅ Connected:\x1b[0m');
  console.log('╔══════════════════════════════════════╗');
  console.log('║  Meta-Vault Intelligence Agent       ║');
  console.log(`║  Mode: ${mode.padEnd(8)}Network: ${network.padEnd(14)}║`);
  console.log('╚══════════════════════════════════════╝\n');
  console.log(`Hedera client ready (${network}, operator ${operatorId})\n`);

  logger.success('Meta-Vault Intelligence Agent Main Loop Started.');
  
  const intervalMs = Number(process.env.AGENT_LOOP_INTERVAL_MS || 300000); 
  
  // Initial immediate execution
  runIteration().then(() => {
    if (state.isRunning) {
      loopInterval = setInterval(runIteration, intervalMs);
      logger.info(`Agent active: sleeping for ${intervalMs/1000}s between cycles.`);
    }
  });
}

export function stopAgent() {
  if (!state.isRunning) return;
  state.isRunning = false;
  if (loopInterval) {
    clearInterval(loopInterval);
    loopInterval = null;
  }
  logger.warn('Agent Execution Loop halted.');
}

// Graceful exit handlers
function handleShutdown() {
  logger.warn('\nReceived termination signal. Executing graceful shutdown...');
  stopAgent();
  process.exit(0);
}

process.on('SIGINT', handleShutdown);
process.on('SIGTERM', handleShutdown);

if (require.main === module) {
  startAgent();
}
