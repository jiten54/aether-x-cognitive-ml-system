/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnomalyEvent, BrainDecision, SystemAction, AnomalySeverity } from '../types/index.ts';
import { logger } from '../utils/Logger.ts';

export class ReasoningEngine {
  constructor() {}

  public async reason(anomaly: AnomalyEvent, context: any[]): Promise<BrainDecision> {
    logger.log('COGNITIVE', 'Reasoning engine analyzing anomaly', { id: anomaly.id, severity: anomaly.severity });

    // 1. Pattern-aware reasoning
    const patternDecision = this.applyPatternRules(anomaly);
    if (patternDecision) {
      return patternDecision as BrainDecision;
    }

    // 2. Rule-based reasoning
    const ruleDecision = this.applyRules(anomaly);
    
    // 3. Statistical reasoning (Context-aware)
    const statisticalDecision = this.applyStatisticalReasoning(anomaly, context);
    
    // 4. Hybrid Decision Making
    // Combine rule-based and statistical decisions based on confidence
    const finalDecision = this.combineDecisions(ruleDecision, statisticalDecision);

    return finalDecision;
  }

  private applyPatternRules(anomaly: AnomalyEvent): Partial<BrainDecision> | null {
    if (!anomaly.patternType) return null;

    let suggestedAction: SystemAction['type'] = 'NO_ACTION';
    let reasoning = '';
    let confidence = 0.9;

    switch (anomaly.patternType) {
      case 'RESOURCE_EXHAUSTION':
        suggestedAction = 'SCALE_UP';
        reasoning = 'Resource exhaustion pattern detected. High CPU and latency with errors. Scaling up to increase capacity.';
        confidence = 0.95;
        break;
      case 'NETWORK_BOTTLENECK':
        suggestedAction = 'ISOLATE';
        reasoning = 'Network bottleneck detected. High latency with low CPU. Isolating node to prevent cascade.';
        confidence = 0.85;
        break;
      case 'MEMORY_LEAK':
        suggestedAction = 'RESTART';
        reasoning = 'Memory leak pattern detected. High memory with stable CPU. Restarting node to clear memory.';
        confidence = 0.9;
        break;
      case 'SERVICE_DEGRADATION':
        suggestedAction = 'RESTART';
        reasoning = 'Service degradation detected. Moderate resource usage with errors. Restarting to restore service health.';
        confidence = 0.8;
        break;
    }

    return {
      action: {
        id: `action-pattern-${Date.now()}`,
        type: suggestedAction,
        targetNodeId: anomaly.nodeId,
        reason: reasoning,
        timestamp: Date.now(),
        status: 'PENDING',
      },
      reasoning,
      confidence,
      source: 'RULE_BASED',
      patternDetected: anomaly.patternType,
    };
  }

  private applyRules(anomaly: AnomalyEvent): Partial<BrainDecision> {
    let suggestedAction: SystemAction['type'] = 'NO_ACTION';
    let reasoning = '';
    let confidence = 0.5;

    if (anomaly.severity === AnomalySeverity.CRITICAL) {
      if (anomaly.metrics.errorCount > 20) {
        suggestedAction = 'RESTART';
        reasoning = 'Critical error count detected. Initiating immediate service restart.';
        confidence = 0.9;
      } else if (anomaly.metrics.cpuUsage > 95) {
        suggestedAction = 'SCALE_UP';
        reasoning = 'Critical CPU saturation. Scaling up resources to handle load.';
        confidence = 0.85;
      } else {
        suggestedAction = 'ISOLATE';
        reasoning = 'Critical unknown anomaly. Isolating node to prevent cascade failure.';
        confidence = 0.7;
      }
    } else if (anomaly.severity === AnomalySeverity.HIGH) {
      if (anomaly.metrics.memoryUsage > 90) {
        suggestedAction = 'RESTART';
        reasoning = 'High memory usage detected. Possible memory leak. Restarting service.';
        confidence = 0.75;
      } else if (anomaly.metrics.latency > 1000) {
        suggestedAction = 'SCALE_UP';
        reasoning = 'High latency detected. Scaling up to improve performance.';
        confidence = 0.7;
      }
    }

    return {
      action: {
        id: `action-${Date.now()}`,
        type: suggestedAction,
        targetNodeId: anomaly.nodeId,
        reason: reasoning,
        timestamp: Date.now(),
        status: 'PENDING',
      },
      reasoning,
      confidence,
      source: 'RULE_BASED',
    };
  }

  private applyStatisticalReasoning(anomaly: AnomalyEvent, context: any[]): Partial<BrainDecision> {
    // Analyze historical context to see if this pattern has occurred before
    const similarAnomalies = context.filter(c => c.metadata?.severity === anomaly.severity);
    
    let suggestedAction: SystemAction['type'] = 'NO_ACTION';
    let reasoning = 'No historical pattern found. Defaulting to statistical baseline.';
    let confidence = 0.4;

    if (similarAnomalies.length > 0) {
      // Find the most successful action from history
      const actionSuccess: Record<string, number> = {};
      similarAnomalies.forEach(a => {
        const action = a.metadata?.action;
        if (action) {
          actionSuccess[action] = (actionSuccess[action] || 0) + 1;
        }
      });

      const bestAction = Object.entries(actionSuccess).sort((a, b) => b[1] - a[1])[0];
      if (bestAction) {
        suggestedAction = bestAction[0] as SystemAction['type'];
        reasoning = `Historical pattern match: ${bestAction[1]} similar anomalies were successfully resolved with ${bestAction[0]}.`;
        confidence = 0.6 + (bestAction[1] / 10);
      }
    }

    return {
      action: {
        id: `action-stat-${Date.now()}`,
        type: suggestedAction,
        targetNodeId: anomaly.nodeId,
        reason: reasoning,
        timestamp: Date.now(),
        status: 'PENDING',
      },
      reasoning,
      confidence,
      source: 'STATISTICAL',
    };
  }

  private combineDecisions(rule: Partial<BrainDecision>, stat: Partial<BrainDecision>): BrainDecision {
    // If rule-based confidence is very high, prefer it
    if (rule.confidence! > 0.8) {
      return {
        anomalyId: '', // Set by caller
        action: rule.action!,
        reasoning: rule.reasoning!,
        confidence: rule.confidence!,
        source: 'RULE_BASED',
      };
    }

    // If statistical confidence is higher, prefer it
    if (stat.confidence! > rule.confidence!) {
      return {
        anomalyId: '',
        action: stat.action!,
        reasoning: stat.reasoning!,
        confidence: stat.confidence!,
        source: 'STATISTICAL',
      };
    }

    // Otherwise, hybrid
    return {
      anomalyId: '',
      action: rule.action!,
      reasoning: `Hybrid Decision: ${rule.reasoning} (Rules) | ${stat.reasoning} (Statistical)`,
      confidence: (rule.confidence! + stat.confidence!) / 2,
      source: 'HYBRID',
    };
  }
}
