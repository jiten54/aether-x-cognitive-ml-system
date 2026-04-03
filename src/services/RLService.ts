/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RLAgent } from '../models/RLAgent.ts';
import { SystemAction, AnomalySeverity } from '../types/index.ts';
import { logger } from '../utils/Logger.ts';

export class RLService {
  private agent: RLAgent;
  private actionHistory: { state: AnomalySeverity; action: SystemAction['type']; timestamp: number }[] = [];

  constructor() {
    this.agent = new RLAgent();
  }

  public async suggestAction(severity: AnomalySeverity): Promise<SystemAction['type']> {
    const action = this.agent.chooseAction(severity);
    this.actionHistory.push({ state: severity, action, timestamp: Date.now() });
    logger.log('INFO', 'RL Agent suggested action', { severity, action });
    return action;
  }

  public async recordOutcome(severity: AnomalySeverity, action: SystemAction['type'], success: boolean, nextSeverity: AnomalySeverity) {
    const reward = this.agent.getReward(action, severity, success);
    this.agent.learn(severity, action, reward, nextSeverity);
    logger.log('INFO', 'RL Agent recorded outcome', { severity, action, success, reward, nextSeverity });
  }

  public getActionHistory(count: number = 10): any[] {
    return this.actionHistory.slice(-count);
  }
}
