/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as tf from '@tensorflow/tfjs-node';
import { SystemMetrics } from '../types/index.ts';
import { logger } from '../utils/Logger.ts';

export class LSTMAnomaly {
  private model: tf.LayersModel | null = null;
  private isTrained: boolean = false;
  private sequenceLength = 10;
  private featureCount = 5; // cpu, memory, latency, requests, errors
  private threshold = 0.05;

  constructor() {}

  public async train(sequences: number[][][]) {
    logger.log('INFO', 'Training LSTM Autoencoder...', { sequenceCount: sequences.length });

    const input = tf.tensor3d(sequences);
    
    const model = tf.sequential();
    
    // Encoder
    model.add(tf.layers.lstm({
      units: 32,
      inputShape: [this.sequenceLength, this.featureCount],
      returnSequences: false
    }));
    
    model.add(tf.layers.repeatVector({ n: this.sequenceLength }));
    
    // Decoder
    model.add(tf.layers.lstm({
      units: 32,
      returnSequences: true
    }));
    
    model.add(tf.layers.timeDistributed({
      layer: tf.layers.dense({ units: this.featureCount })
    }));

    model.compile({ optimizer: 'adam', loss: 'meanSquaredError' });

    await model.fit(input, input, {
      epochs: 20,
      batchSize: 32,
      verbose: 0
    });

    this.model = model;
    this.isTrained = true;
    
    // Calculate dynamic threshold from training data
    const predictions = model.predict(input) as tf.Tensor;
    const errors = tf.metrics.meanSquaredError(input, predictions);
    const meanError = errors.mean().dataSync()[0];
    const stdError = this.calculateStd(errors.dataSync() as Float32Array, meanError);
    
    this.threshold = meanError + 3 * stdError;
    
    logger.log('INFO', 'LSTM Autoencoder trained', { threshold: this.threshold.toFixed(4) });
    
    input.dispose();
    predictions.dispose();
    errors.dispose();
  }

  private calculateStd(data: Float32Array, mean: number): number {
    const squareDiffs = data.map(value => Math.pow(value - mean, 2));
    const avgSquareDiff = squareDiffs.reduce((a, b) => a + b, 0) / squareDiffs.length;
    return Math.sqrt(avgSquareDiff);
  }

  public predict(sequence: number[][]): { isAnomaly: boolean; score: number } {
    if (!this.isTrained || !this.model) {
      return { isAnomaly: false, score: 0 };
    }

    const input = tf.tensor3d([sequence]);
    const prediction = this.model.predict(input) as tf.Tensor;
    const error = tf.metrics.meanSquaredError(input, prediction).dataSync()[0];
    
    const isAnomaly = error > this.threshold;
    
    input.dispose();
    prediction.dispose();
    
    return { isAnomaly, score: error / this.threshold };
  }

  public getIsTrained(): boolean {
    return this.isTrained;
  }
}
