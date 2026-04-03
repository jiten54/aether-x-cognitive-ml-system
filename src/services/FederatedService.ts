/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FederatedAggregator } from '../models/FederatedAggregator.ts';
import { FederatedModelUpdate, SystemState } from '../types/index.ts';
import { logger } from '../utils/Logger.ts';
import { CognitiveBrain } from '../brain/CognitiveBrain.ts';

export class FederatedService {
  private aggregator: FederatedAggregator;
  private brain: CognitiveBrain;
  private aggregationInterval = 60000; // 1 minute

  constructor(brain: CognitiveBrain) {
    this.aggregator = new FederatedAggregator();
    this.brain = brain;
    this.startAggregationLoop();
  }

  private startAggregationLoop() {
    setInterval(() => {
      const globalWeights = this.aggregator.aggregate();
      const currentRound = this.aggregator.getCurrentRound();
      
      this.brain.updateState({
        lastAggregationTime: Date.now(),
        modelRound: currentRound,
      });
      
      logger.log('INFO', 'Federated aggregation round complete', { round: currentRound, globalWeights });
    }, this.aggregationInterval);
  }

  public addUpdate(update: FederatedModelUpdate) {
    this.aggregator.addUpdate(update);
  }

  public getGlobalWeights(): number[] {
    return this.aggregator.getGlobalWeights();
  }

  public getCurrentRound(): number {
    return this.aggregator.getCurrentRound();
  }
}
