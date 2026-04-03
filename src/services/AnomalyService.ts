/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { v4 as uuidv4 } from 'uuid';
import { AnomalyEnsemble } from '../models/AnomalyEnsemble.ts';
import { LSTMAnomaly } from '../models/LSTMAnomaly.ts';
import { SequenceGenerator } from '../utils/SequenceGenerator.ts';
import { CognitiveBrain } from '../brain/CognitiveBrain.ts';
import { SystemMetrics, AnomalyEvent, AnomalySeverity, SystemAction } from '../types/index.ts';
import { logger } from '../utils/Logger.ts';

export class AnomalyService {
  private ensemble: AnomalyEnsemble;
  private lstm: LSTMAnomaly;
  private sequenceGenerator: SequenceGenerator;
  private brain: CognitiveBrain;
  private anomalies: AnomalyEvent[] = [];
  private maxAnomalies = 1000;

  constructor(brain: CognitiveBrain) {
    this.ensemble = new AnomalyEnsemble();
    this.lstm = new LSTMAnomaly();
    this.sequenceGenerator = new SequenceGenerator();
    this.brain = brain;
  }

  public async processMetrics(metrics: SystemMetrics): Promise<SystemAction[]> {
    // 1. Add to sequence generator
    this.sequenceGenerator.addMetrics(metrics);

    // 2. Statistical & Rule-based scoring
    const ensembleResult = this.ensemble.predict(metrics);
    
    // 3. LSTM-based scoring
    let lstmScore = 0;
    const sequence = this.sequenceGenerator.getLatestSequence(metrics.nodeId);
    if (sequence && this.lstm.getIsTrained()) {
      const lstmResult = this.lstm.predict(sequence);
      lstmScore = lstmResult.score;
    }

    // 4. Ensemble Fusion
    const weights = { mahalanobis: 0.4, ruleBased: 0.3, lstm: 0.3 };
    const finalScore = (ensembleResult.score * weights.mahalanobis) + 
                      (ensembleResult.score * weights.ruleBased) + // Simplified for now
                      (lstmScore * weights.lstm);
    
    const confidence = (ensembleResult.confidence + (this.lstm.getIsTrained() ? 0.9 : 0.5)) / 2;

    if (finalScore > 0.7) {
      const severity = this.calculateSeverity(finalScore);
      const anomaly: AnomalyEvent = {
        id: uuidv4(),
        nodeId: metrics.nodeId,
        timestamp: Date.now(),
        severity,
        score: finalScore,
        confidence,
        metrics,
        description: `Anomaly detected on node ${metrics.nodeId} with score ${finalScore.toFixed(2)}`,
        modelContributions: {
          mahalanobis: ensembleResult.score * weights.mahalanobis,
          ruleBased: 0.3, // Placeholder
          lstm: lstmScore * weights.lstm,
        }
      };

      this.anomalies.push(anomaly);
      if (this.anomalies.length > this.maxAnomalies) {
        this.anomalies.shift();
      }

      logger.log('WARN', 'Anomaly detected', { id: anomaly.id, nodeId: anomaly.nodeId, severity: anomaly.severity });

      // 5. Brain processing (RAG + Reasoning + Planning)
      const plan = await this.brain.processAnomaly(anomaly);
      return plan;
    }

    // 6. Periodic Training for LSTM
    if (Math.random() < 0.01) { // 1% chance per metrics batch to trigger training
      const sequences = this.sequenceGenerator.getAllSequences();
      if (sequences.length > 50) {
        this.lstm.train(sequences).catch(err => logger.log('ERROR', 'LSTM training failed', { err }));
      }
    }

    return [];
  }

  private calculateSeverity(score: number): AnomalySeverity {
    if (score > 1.5) return AnomalySeverity.CRITICAL;
    if (score > 1.2) return AnomalySeverity.HIGH;
    if (score > 0.9) return AnomalySeverity.MEDIUM;
    return AnomalySeverity.LOW;
  }

  public getRecentAnomalies(count: number = 10): AnomalyEvent[] {
    return this.anomalies.slice(-count);
  }

  public getAllAnomalies(): AnomalyEvent[] {
    return [...this.anomalies];
  }
}
