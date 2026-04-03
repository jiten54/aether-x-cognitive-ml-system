/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FederatedModelUpdate } from '../types/index.ts';
import { logger } from '../utils/Logger.ts';

export class FederatedAggregator {
  private globalWeights: number[] = [0.2, 0.2, 0.2, 0.2, 0.2]; // Initial weights for [cpu, memory, latency, requests, errors]
  private updates: FederatedModelUpdate[] = [];
  private currentRound = 0;
  private minUpdatesPerRound = 5;

  public addUpdate(update: FederatedModelUpdate) {
    if (update.round !== this.currentRound) {
      logger.log('WARN', 'Update from incorrect round received', { nodeId: update.nodeId, round: update.round, currentRound: this.currentRound });
      return;
    }
    this.updates.push(update);
    logger.log('INFO', 'Federated update received', { nodeId: update.nodeId, round: update.round });
  }

  public aggregate(): number[] {
    if (this.updates.length < this.minUpdatesPerRound) {
      logger.log('WARN', 'Not enough updates for aggregation', { updates: this.updates.length, min: this.minUpdatesPerRound });
      return this.globalWeights;
    }

    const totalSamples = this.updates.reduce((sum, u) => sum + u.sampleSize, 0);
    const newWeights = new Array(this.globalWeights.length).fill(0);

    for (const update of this.updates) {
      const weight = update.sampleSize / totalSamples;
      for (let i = 0; i < update.weights.length; i++) {
        newWeights[i] += update.weights[i] * weight;
      }
    }

    this.globalWeights = newWeights;
    this.updates = [];
    this.currentRound++;
    logger.log('INFO', 'Federated aggregation complete', { globalWeights: this.globalWeights, nextRound: this.currentRound });
    return this.globalWeights;
  }

  public getGlobalWeights(): number[] {
    return [...this.globalWeights];
  }

  public getCurrentRound(): number {
    return this.currentRound;
  }
}
