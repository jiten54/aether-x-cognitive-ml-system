/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SystemAction, BrainDecision } from '../types/index.ts';
import { logger } from '../utils/Logger.ts';

export class Planner {
  constructor() {}

  public async createPlan(decision: BrainDecision): Promise<SystemAction[]> {
    const actions: SystemAction[] = [];

    // Multi-step execution: detect -> analyze -> decide -> act -> monitor
    
    // 1. Analyze (Implicit in reasoning)
    
    // 2. Decide (Implicit in reasoning)
    
    // 3. Act (The suggested action)
    if (decision.action.type !== 'NO_ACTION') {
      actions.push(decision.action);
    }
    
    // 4. Monitor (Simulated as a follow-up action)
    const monitorAction: SystemAction = {
      id: `monitor-${Date.now()}`,
      type: 'NO_ACTION',
      targetNodeId: decision.action.targetNodeId,
      reason: 'Monitoring system health after corrective action',
      timestamp: Date.now() + 10000,
      status: 'PENDING',
    };
    actions.push(monitorAction);

    logger.log('INFO', 'System plan created', { actionCount: actions.length, targetNode: decision.action.targetNodeId });
    return actions;
  }
}
