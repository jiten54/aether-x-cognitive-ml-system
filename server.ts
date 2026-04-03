/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { CognitiveBrain } from './src/brain/CognitiveBrain.ts';
import { AnomalyService } from './src/services/AnomalyService.ts';
import { FederatedService } from './src/services/FederatedService.ts';
import { RLService } from './src/services/RLService.ts';
import { DataService } from './src/services/DataService.ts';
import { BrainService } from './src/services/BrainService.ts';
import { logger } from './src/utils/Logger.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // 1. Initialize AETHER-X v2 Core System
  logger.log('INFO', 'Initializing AETHER-X v2: Autonomous Federated Cognitive Intelligence System...');
  
  const brain = new CognitiveBrain();
  const brainService = new BrainService(brain);
  const anomalyService = new AnomalyService(brain);
  const federatedService = new FederatedService(brain);
  const rlService = new RLService();
  const dataService = new DataService(anomalyService, federatedService);

  // 2. API Routes
  
  // System Status
  app.get('/api/status', async (req, res) => {
    const brainStatus = brainService.getStatus();
    res.json({
      status: 'ONLINE',
      version: '2.0.0-stable',
      uptime: process.uptime(),
      nodes: dataService.getNodes(),
      brain: brainStatus,
      anomalies: anomalyService.getRecentAnomalies(10),
      federated: {
        round: federatedService.getCurrentRound(),
        globalWeights: federatedService.getGlobalWeights(),
      },
      rl: {
        history: rlService.getActionHistory(10),
      }
    });
  });

  // Anomalies List
  app.get('/api/anomalies', (req, res) => {
    res.json(anomalyService.getAllAnomalies());
  });

  // Logs
  app.get('/api/logs', (req, res) => {
    res.json(logger.getRecentLogs(100));
  });

  // Manual Anomaly Trigger
  app.post('/api/test/anomaly', async (req, res) => {
    const { nodeId } = req.body;
    const result = await brainService.triggerManualAnomaly(nodeId);
    res.json(result);
  });

  // 3. Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    logger.log('INFO', `AETHER-X v2 Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start AETHER-X v2 server:', err);
});
