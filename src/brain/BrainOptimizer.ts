/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SystemAction, AnomalySeverity } from '../types/index.ts';
import { logger } from '../utils/Logger.ts';

export class BrainOptimizer {
  private actionSuccessRates: Record<string, number> = {
    'RESTART': 0.8,
    'SCALE_UP': 0.9,
    'SCALE_DOWN': 0.7,
    'ROLLBACK': 0.85,
    'ISOLATE': 0.95,
    'NO_ACTION': 1.0,
  };

  private learningRate = 0.05;

  public getSuccessRate(action: SystemAction['type']): number {
    return this.actionSuccessRates[action] || 0.5;
  }

  public recordOutcome(action: SystemAction['type'], success: boolean) {
    const currentRate = this.actionSuccessRates[action] || 0.5;
    const target = success ? 1.0 : 0.0;
    
    // Update success rate using moving average
    this.actionSuccessRates[action] = currentRate + this.learningRate * (target - currentRate);
    
    logger.log('BRAIN', 'Brain optimizer updated success rates', { 
      action, 
      success, 
      newRate: this.actionSuccessRates[action].toFixed(2) 
    });
  }

  public getWeights(): Record<string, number> {
    return { ...this.actionSuccessRates };
  }
}
