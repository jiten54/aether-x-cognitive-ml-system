/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { VectorStore, vectorStore } from '../utils/VectorStore.ts';
import { ReasoningEngine } from './ReasoningEngine.ts';
import { Planner } from './Planner.ts';
import { DecisionEngine } from './DecisionEngine.ts';
import { PatternDetector } from './PatternDetector.ts';
import { BrainOptimizer } from './BrainOptimizer.ts';
import { AnomalyEvent, BrainDecision, SystemAction, SystemState, AnomalySeverity } from '../types/index.ts';
import { logger } from '../utils/Logger.ts';

export class CognitiveBrain {
  private memory: VectorStore;
  private reasoning: ReasoningEngine;
  private planner: Planner;
  private decisionEngine: DecisionEngine;
  private patternDetector: PatternDetector;
  private optimizer: BrainOptimizer;
  private state: SystemState;

  constructor() {
    this.memory = vectorStore;
    this.optimizer = new BrainOptimizer();
    this.reasoning = new ReasoningEngine();
    this.planner = new Planner();
    this.decisionEngine = new DecisionEngine(this.optimizer);
    this.patternDetector = new PatternDetector();
    this.state = {
      globalAnomalyScore: 0,
      activeNodes: 0,
      lastAggregationTime: Date.now(),
      modelRound: 0,
    };
  }

  public async processAnomaly(anomaly: AnomalyEvent): Promise<SystemAction[]> {
    logger.log('COGNITIVE', 'Brain processing anomaly', { id: anomaly.id, severity: anomaly.severity });

    // 1. Pattern Detection
    const pattern = this.patternDetector.detect(anomaly.metrics);
    if (pattern) {
      anomaly.patternType = pattern.type;
      logger.log('BRAIN', `Pattern detected: ${pattern.type}`, { description: pattern.description });
    }

    // 2. Memory retrieval (RAG)
    const context = await this.memory.search(anomaly.description, 5);
    
    // 3. Reasoning (Hybrid: Rule-based + Statistical)
    const reasoningResult = await this.reasoning.reason(anomaly, context);
    reasoningResult.anomalyId = anomaly.id;
    
    // 4. Decision Fusion (XAI)
    const fusionResult = this.decisionEngine.fuse(
      anomaly, 
      reasoningResult.action.type, // Simulated RL suggestion
      reasoningResult.action.type, // Rule-based suggestion
      context
    );

    // 5. Planning
    const plan = await this.planner.createPlan(fusionResult);
    
    // 6. Store in memory
    await this.memory.addEntry(`Anomaly ${anomaly.id} handled with action ${fusionResult.action.type}. Reasoning: ${fusionResult.reasoning}`, {
      anomalyId: anomaly.id,
      action: fusionResult.action.type,
      confidence: fusionResult.confidence,
      severity: anomaly.severity,
      timestamp: Date.now(),
    });

    logger.log('COGNITIVE', 'Brain decision finalized', { action: fusionResult.action.type, confidence: fusionResult.confidence.toFixed(2) });
    return plan;
  }

  public recordActionOutcome(actionType: SystemAction['type'], success: boolean) {
    this.optimizer.recordOutcome(actionType, success);
  }

  public updateState(newState: Partial<SystemState>) {
    this.state = { ...this.state, ...newState };
    logger.log('DEBUG', 'Brain state updated', { state: this.state });
  }

  public getSystemStatus(): any {
    return {
      state: this.state,
      optimizerWeights: this.optimizer.getWeights(),
    };
  }
}
