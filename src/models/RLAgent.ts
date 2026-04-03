/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SystemAction, AnomalySeverity } from '../types/index.ts';
import { logger } from '../utils/Logger.ts';

export class RLAgent {
  private qTable: Record<string, number[]> = {};
  private actions: SystemAction['type'][] = ['NO_ACTION', 'RESTART', 'SCALE_UP', 'SCALE_DOWN', 'ROLLBACK', 'ISOLATE'];
  private learningRate = 0.1;
  private discountFactor = 0.9;
  private epsilon = 0.1;

  constructor() {
    this.initializeQTable();
  }

  private initializeQTable() {
    const states = [AnomalySeverity.LOW, AnomalySeverity.MEDIUM, AnomalySeverity.HIGH, AnomalySeverity.CRITICAL];
    for (const state of states) {
      this.qTable[state] = new Array(this.actions.length).fill(0);
    }
  }

  public chooseAction(state: AnomalySeverity): SystemAction['type'] {
    if (Math.random() < this.epsilon) {
      return this.actions[Math.floor(Math.random() * this.actions.length)];
    }

    const qValues = this.qTable[state];
    const maxQ = Math.max(...qValues);
    const bestActions = this.actions.filter((_, i) => qValues[i] === maxQ);
    return bestActions[Math.floor(Math.random() * bestActions.length)];
  }

  public learn(state: AnomalySeverity, action: SystemAction['type'], reward: number, nextState: AnomalySeverity) {
    const actionIndex = this.actions.indexOf(action);
    const currentQ = this.qTable[state][actionIndex];
    const maxNextQ = Math.max(...this.qTable[nextState]);

    this.qTable[state][actionIndex] = currentQ + this.learningRate * (reward + this.discountFactor * maxNextQ - currentQ);
    logger.log('DEBUG', 'RL Agent learning update', { state, action, reward, nextState });
  }

  public getReward(action: SystemAction['type'], severity: AnomalySeverity, success: boolean): number {
    if (!success) return -20;
    if (severity === AnomalySeverity.CRITICAL && action !== 'NO_ACTION') return 20;
    if (severity === AnomalySeverity.LOW && action === 'NO_ACTION') return 10;
    if (severity === AnomalySeverity.LOW && action !== 'NO_ACTION') return -10;
    return 5;
  }
}
