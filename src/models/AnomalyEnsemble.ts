/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Matrix, inverse } from 'ml-matrix';
import { SystemMetrics, AnomalySeverity } from '../types/index.ts';
import { logger } from '../utils/Logger.ts';

export class AnomalyEnsemble {
  private isTrained: boolean = false;
  private trainingData: number[][] = [];
  private maxTrainingSize = 1000;
  private mean: number[] = [];
  private invCovariance: Matrix = new Matrix(0, 0);

  constructor() {}

  public train(metrics: SystemMetrics[]) {
    const data = metrics.map(m => [m.cpuUsage, m.memoryUsage, m.latency, m.requestCount, m.errorCount]);
    this.trainingData = [...this.trainingData, ...data].slice(-this.maxTrainingSize);

    if (this.trainingData.length >= 100) {
      const matrix = new Matrix(this.trainingData);
      this.mean = matrix.mean('column');
      
      const centered = matrix.clone();
      for (let i = 0; i < centered.rows; i++) {
        for (let j = 0; j < centered.columns; j++) {
          centered.set(i, j, centered.get(i, j) - this.mean[j]);
        }
      }
      
      const covariance = centered.transpose().mmul(centered).div(centered.rows - 1);
      
      try {
        this.invCovariance = inverse(covariance);
        this.isTrained = true;
        logger.log('INFO', 'Anomaly ensemble trained (Statistical + Ensemble)', { dataSize: this.trainingData.length });
      } catch (e) {
        logger.log('ERROR', 'Failed to invert covariance matrix', { error: String(e) });
      }
    }
  }

  public predict(metrics: SystemMetrics): { isAnomaly: boolean; score: number; confidence: number; severity: AnomalySeverity } {
    if (!this.isTrained) {
      return { isAnomaly: false, score: 0, confidence: 0, severity: AnomalySeverity.LOW };
    }

    const input = [metrics.cpuUsage, metrics.memoryUsage, metrics.latency, metrics.requestCount, metrics.errorCount];
    
    // 1. Statistical Score (Mahalanobis)
    const diff = Matrix.from1DArray(1, input.length, input.map((v, i) => v - this.mean[i]));
    const distance = Math.sqrt(diff.mmul(this.invCovariance).mmul(diff.transpose()).get(0, 0));

    // 2. Rule-based Score (Thresholding)
    let ruleScore = 0;
    if (metrics.cpuUsage > 90) ruleScore += 0.5;
    if (metrics.memoryUsage > 90) ruleScore += 0.5;
    if (metrics.errorCount > 10) ruleScore += 0.8;
    if (metrics.latency > 500) ruleScore += 0.4;

    // 3. Ensemble Scoring
    // Combine distance-based score with rule-based score
    const ensembleScore = (distance / 5) * 0.6 + ruleScore * 0.4;
    const confidence = Math.min(1.0, distance / 10 + ruleScore / 2);

    const isAnomaly = ensembleScore > 1.0;
    let severity = AnomalySeverity.LOW;

    if (isAnomaly) {
      if (ensembleScore > 2.5) severity = AnomalySeverity.CRITICAL;
      else if (ensembleScore > 1.8) severity = AnomalySeverity.HIGH;
      else severity = AnomalySeverity.MEDIUM;
    }

    return { isAnomaly, score: ensembleScore, confidence, severity };
  }
}
