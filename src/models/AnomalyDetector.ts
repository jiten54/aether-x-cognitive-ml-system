/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Matrix, inverse } from 'ml-matrix';
import { SystemMetrics, AnomalySeverity } from '../types/index.ts';
import { logger } from '../utils/Logger.ts';

export class AnomalyDetector {
  private isTrained: boolean = false;
  private trainingData: number[][] = [];
  private maxTrainingSize = 500;
  private mean: number[] = [];
  private invCovariance: Matrix = new Matrix(0, 0);

  constructor() {}

  public train(metrics: SystemMetrics[]) {
    const data = metrics.map(m => [m.cpuUsage, m.memoryUsage, m.latency, m.requestCount, m.errorCount]);
    this.trainingData = [...this.trainingData, ...data].slice(-this.maxTrainingSize);

    if (this.trainingData.length >= 50) {
      const matrix = new Matrix(this.trainingData);
      
      // Calculate mean
      this.mean = matrix.mean('column');
      
      // Calculate covariance matrix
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
        logger.log('INFO', 'Anomaly detection model trained (Mahalanobis)', { dataSize: this.trainingData.length });
      } catch (e) {
        logger.log('ERROR', 'Failed to invert covariance matrix', { error: String(e) });
      }
    }
  }

  public predict(metrics: SystemMetrics): { isAnomaly: boolean; score: number; severity: AnomalySeverity } {
    if (!this.isTrained) {
      return { isAnomaly: false, score: 0, severity: AnomalySeverity.LOW };
    }

    const input = [metrics.cpuUsage, metrics.memoryUsage, metrics.latency, metrics.requestCount, metrics.errorCount];
    
    // Calculate Mahalanobis distance
    const diff = Matrix.from1DArray(1, input.length, input.map((v, i) => v - this.mean[i]));
    const distance = Math.sqrt(diff.mmul(this.invCovariance).mmul(diff.transpose()).get(0, 0));

    // Threshold based on distance (typically > 3 or 4 is an anomaly)
    const isAnomaly = distance > 4.5;
    let severity = AnomalySeverity.LOW;

    if (isAnomaly) {
      if (distance > 10) severity = AnomalySeverity.CRITICAL;
      else if (distance > 7) severity = AnomalySeverity.HIGH;
      else severity = AnomalySeverity.MEDIUM;
    }

    return { isAnomaly, score: distance, severity };
  }
}
