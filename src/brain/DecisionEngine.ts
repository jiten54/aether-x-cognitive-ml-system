/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SystemAction, AnomalyEvent, BrainDecision, AnomalySeverity } from '../types/index.ts';
import { logger } from '../utils/Logger.ts';
import { BrainOptimizer } from './BrainOptimizer.ts';

export class DecisionEngine {
  private optimizer: BrainOptimizer;

  constructor(optimizer: BrainOptimizer) {
    this.optimizer = optimizer;
  }

  public fuse(
    anomaly: AnomalyEvent, 
    rlAction: SystemAction['type'], 
    ruleAction: SystemAction['type'], 
    historicalContext: any[]
  ): BrainDecision {
    logger.log('BRAIN', 'Decision fusion engine processing anomaly', { id: anomaly.id });

    // 1. Calculate weighted scores for each action
    const actions: SystemAction['type'][] = ['RESTART', 'SCALE_UP', 'SCALE_DOWN', 'ROLLBACK', 'ISOLATE', 'NO_ACTION'];
    const actionScores: Record<string, number> = {};

    for (const action of actions) {
      let score = 0;

      // a. Rule-based contribution
      if (action === ruleAction) score += 0.4;

      // b. RL contribution
      if (action === rlAction) score += 0.3;

      // c. Historical success weighting
      const successRate = this.optimizer.getSuccessRate(action);
      score += successRate * 0.3;

      // d. Anomaly score and confidence weighting
      // If anomaly is critical, we favor strong actions
      if (anomaly.severity === AnomalySeverity.CRITICAL && action !== 'NO_ACTION') {
        score *= (1 + anomaly.score / 10);
      }

      actionScores[action] = score;
    }

    // 2. Select final action
    const finalActionType = Object.entries(actionScores).sort((a, b) => b[1] - a[1])[0][0] as SystemAction['type'];
    const confidence = Math.min(1.0, actionScores[finalActionType] / 1.5);

    // 3. Generate explanation (XAI)
    const explanation = this.generateExplanation(anomaly, finalActionType, rlAction, ruleAction, confidence);

    const action: SystemAction = {
      id: `action-fused-${Date.now()}`,
      type: finalActionType,
      targetNodeId: anomaly.nodeId,
      reason: explanation,
      timestamp: Date.now(),
      status: 'PENDING',
    };

    return {
      anomalyId: anomaly.id,
      action,
      reasoning: explanation,
      confidence,
      source: 'COGNITIVE_FUSION',
      rlSuggestion: rlAction,
      historicalSuccess: this.optimizer.getSuccessRate(finalActionType),
    };
  }

  private generateExplanation(
    anomaly: AnomalyEvent, 
    finalAction: SystemAction['type'], 
    rlAction: SystemAction['type'], 
    ruleAction: SystemAction['type'], 
    confidence: number
  ): string {
    const parts = [];
    parts.push(`Final decision: ${finalAction}.`);
    
    if (finalAction === rlAction && finalAction === ruleAction) {
      parts.push('Strong consensus between RL agent and safety rules.');
    } else if (finalAction === ruleAction) {
      parts.push('Decision prioritized safety rules over RL suggestion.');
    } else if (finalAction === rlAction) {
      parts.push('Decision prioritized RL agent learning over safety rules.');
    } else {
      parts.push('Decision based on historical success weighting.');
    }

    parts.push(`Anomaly score: ${anomaly.score.toFixed(2)} with ${(anomaly.confidence * 100).toFixed(0)}% confidence.`);
    parts.push(`Historical success rate for ${finalAction}: ${(this.optimizer.getSuccessRate(finalAction) * 100).toFixed(0)}%.`);
    
    return parts.join(' ');
  }
}
