/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MetricsGenerator } from '../utils/MetricsGenerator.ts';
import { SystemMetrics, FederatedModelUpdate } from '../types/index.ts';
import { logger } from '../utils/Logger.ts';
import { AnomalyService } from './AnomalyService.ts';
import { FederatedService } from './FederatedService.ts';

export class DataService {
  private nodes: MetricsGenerator[] = [];
  private nodeCount = 20; // Increased to 20 nodes
  private metricsInterval = 3000; // 3 seconds
  private federatedInterval = 45000; // 45 seconds
  private anomalyService: AnomalyService;
  private federatedService: FederatedService;

  constructor(anomalyService: AnomalyService, federatedService: FederatedService) {
    this.anomalyService = anomalyService;
    this.federatedService = federatedService;
    this.initializeNodes();
    this.startDataPipeline();
  }

  private initializeNodes() {
    for (let i = 0; i < this.nodeCount; i++) {
      this.nodes.push(new MetricsGenerator(`node-${i}`));
    }
    logger.log('INFO', 'Distributed nodes initialized', { count: this.nodeCount });
  }

  private startDataPipeline() {
    // 1. Metrics generation loop (Simulated Kafka Stream)
    setInterval(async () => {
      for (const node of this.nodes) {
        // Randomly simulate an anomaly (8% chance)
        const isAnomaly = Math.random() < 0.08;
        const metrics = node.generate(isAnomaly);
        
        // Process metrics through anomaly service (Simulated Stream Processing)
        const actions = await this.anomalyService.processMetrics(metrics);
        
        if (actions.length > 0) {
          logger.log('INFO', 'Actions generated for node', { nodeId: metrics.nodeId, actionCount: actions.length });
        }
      }
    }, this.metricsInterval);

    // 2. Federated learning loop (Simulated Batch Processing)
    setInterval(() => {
      const currentRound = this.federatedService.getCurrentRound();
      for (let i = 0; i < this.nodeCount; i++) {
        const update: FederatedModelUpdate = {
          nodeId: `node-${i}`,
          weights: [Math.random(), Math.random(), Math.random(), Math.random(), Math.random()],
          sampleSize: Math.floor(Math.random() * 200) + 100,
          round: currentRound,
        };
        this.federatedService.addUpdate(update);
      }
      logger.log('INFO', 'Federated updates sent from nodes for round', { round: currentRound });
    }, this.federatedInterval);
  }

  public getNodes(): string[] {
    return this.nodes.map((_, i) => `node-${i}`);
  }
}
