/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum AnomalySeverity {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

export interface SystemMetrics {
  nodeId: string;
  timestamp: number;
  cpuUsage: number;
  memoryUsage: number;
  latency: number;
  requestCount: number;
  errorCount: number;
}

export interface AnomalyEvent {
  id: string;
  nodeId: string;
  timestamp: number;
  severity: AnomalySeverity;
  score: number;
  confidence: number;
  metrics: SystemMetrics;
  description: string;
  modelContributions?: {
    mahalanobis: number;
    ruleBased: number;
    lstm: number;
  };
  patternType?: string;
}

export interface SystemAction {
  id: string;
  type: 'RESTART' | 'SCALE_UP' | 'SCALE_DOWN' | 'ROLLBACK' | 'ISOLATE' | 'NO_ACTION';
  targetNodeId: string;
  reason: string;
  timestamp: number;
  status: 'PENDING' | 'EXECUTING' | 'COMPLETED' | 'FAILED';
}

export interface FederatedModelUpdate {
  nodeId: string;
  weights: number[];
  sampleSize: number;
  round: number;
}

export interface SystemLog {
  id: string;
  timestamp: number;
  level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG' | 'COGNITIVE' | 'BRAIN';
  message: string;
  metadata?: Record<string, any>;
}

export interface BrainDecision {
  anomalyId: string;
  action: SystemAction;
  reasoning: string;
  confidence: number;
  source: 'RULE_BASED' | 'STATISTICAL' | 'HYBRID' | 'COGNITIVE_FUSION';
  patternDetected?: string;
  rlSuggestion?: SystemAction['type'];
  historicalSuccess?: number;
}

export interface SystemState {
  globalAnomalyScore: number;
  activeNodes: number;
  lastAggregationTime: number;
  modelRound: number;
}

export interface FailurePattern {
  type: string;
  severity: AnomalySeverity;
  description: string;
}
