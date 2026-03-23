import * as http from 'http';
import { getBonzoVaultData } from './api/bonzo';
import { getLiquidityFlows } from './api/mirrorNode';
import { getOracleData } from './api/oracle';
import { calculateVaultScore } from './engine/scoring';
import { evaluateReallocation } from './engine/decision';
import { mockVaults, mockMetrics } from './lib/mockVaultData';
import { VaultScore, VaultMetrics } from './types';

process.env.AGENT_MODE = 'demo';

const server = http.createServer(async (req, res) => {
  if (req.url === '/') {
    try {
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

        scores.push(calculateVaultScore(vault.id, metrics));
      }

      const currentVault = mockVaults[0];
      const currentScore = scores[0];
      const decision = evaluateReallocation(currentVault, currentScore, mockVaults, scores);

      // Generate HTML response
      const html = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Meta-Vault Intelligence Agent</title>
        <style>
          body { font-family: 'Inter', 'Segoe UI', sans-serif; background: #0f172a; color: #f8fafc; padding: 2rem; }
          .container { max-width: 900px; margin: 0 auto; }
          h1 { color: #38bdf8; text-align: center; margin-bottom: 2rem; font-weight: 800; }
          .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
          .card { background: #1e293b; border-radius: 12px; padding: 1.5rem; border: 1px solid #334155; }
          .card h3 { margin-top: 0; color: #f1f5f9; border-bottom: 1px solid #334155; padding-bottom: 0.5rem; }
          .metric { display: flex; justify-content: space-between; margin: 0.5rem 0; font-size: 0.95rem; }
          .metric-value { font-weight: bold; color: #7dd3fc; }
          .score-highlight { color: #facc15; font-size: 1.1em; }
          
          .decision-panel { 
            background: #1e293b; 
            border-radius: 12px; 
            padding: 2.5rem; 
            text-align: center; 
            border: 2px solid ${decision.action === 'REALLOCATE' ? '#10b981' : '#64748b'}; 
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
          }
          .action-badge { 
            display: inline-block; 
            padding: 0.5rem 1.5rem; 
            border-radius: 9999px; 
            font-weight: 800; 
            letter-spacing: 0.05em;
            font-size: 1.2rem; 
            background: ${decision.action === 'REALLOCATE' ? '#10b981' : '#64748b'}; 
            color: white; 
            margin-bottom: 1rem; 
            text-transform: uppercase;
          }
          .reasoning { text-align: left; background: #0f172a; padding: 1.5rem; border-radius: 8px; margin-top: 1.5rem; border: 1px dashed #475569; }
          .reasoning h4 { margin-top: 0; color: #94a3b8; }
          .reasoning ul { margin: 0; padding-left: 1.5rem; }
          .reasoning li { margin: 0.5rem 0; color: #cbd5e1; line-height: 1.5; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>⚡ Meta-Vault Intelligence Core</h1>
          
          <div class="grid">
            ${scores.map(s => `
              <div class="card ${s.vaultId === currentVault.id ? 'current-vault' : ''}">
                <h3>${mockVaults.find(v => v.id === s.vaultId)?.name} ${s.vaultId === currentVault.id ? '(Current)' : ''}</h3>
                <div class="metric"><span>Score:</span> <span class="metric-value score-highlight">${s.score.toFixed(2)}</span></div>
                <div class="metric"><span>APY:</span> <span class="metric-value">${s.metrics.apy}%</span></div>
                <div class="metric"><span>TVL:</span> <span class="metric-value">$${s.metrics.tvl.toLocaleString()}</span></div>
                <div class="metric"><span>Volatility:</span> <span class="metric-value">${s.metrics.volatility}</span></div>
                <div class="metric"><span>Trend:</span> <span class="metric-value">${s.metrics.trendMomentum > 0 ? '+' : ''}${s.metrics.trendMomentum}</span></div>
              </div>
            `).join('')}
          </div>

          <div class="decision-panel">
            <div class="action-badge">${decision.action}</div>
            <h2>${decision.reason}</h2>
            <div style="font-size: 1.2rem; margin: 1.5rem 0; padding: 1rem; background: rgba(0,0,0,0.2); border-radius: 6px;">
              <strong>${decision.from || 'None'}</strong> &rarr; <strong style="color: ${decision.action === 'REALLOCATE' ? '#10b981' : '#e2e8f0'}">${decision.to}</strong>
            </div>
            
            <div style="display: flex; justify-content: center; gap: 3rem; margin: 2rem 0; flex-wrap: wrap;">
              <div style="text-align: center;">
                <div style="color: #94a3b8; font-size: 0.9rem; margin-bottom: 0.5rem;">Score Delta</div>
                <strong style="font-size: 1.5rem; color:#10b981">+${decision.score_difference}</strong>
              </div>
              <div style="text-align: center;">
                <div style="color: #94a3b8; font-size: 0.9rem; margin-bottom: 0.5rem;">Expected APY Gain</div>
                <strong style="font-size: 1.5rem; color:#10b981">+${decision.expectedApyGain}%</strong>
              </div>
              <div style="text-align: center;">
                <div style="color: #94a3b8; font-size: 0.9rem; margin-bottom: 0.5rem;">Confidence Level</div>
                <strong style="font-size: 1.5rem; color:#38bdf8">${(decision.confidence * 100).toFixed(0)}%</strong>
              </div>
            </div>
            
            <div class="reasoning">
              <h4>Decision Logic trace:</h4>
              <ul>
                ${decision.reasoning.map(r => `<li>${r}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      </body>
      </html>
      `;
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(html);
    } catch (err) {
      console.error(err);
      res.writeHead(500);
      res.end('Internal Server Error: ' + err);
    }
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

const PORT = 8080;
server.listen(PORT, () => {
  console.log(`[Meta-Vault] Server running at http://localhost:${PORT}`);
  console.log(`[Meta-Vault] Analyzing vaults via Intelligence Engine...`);
});
