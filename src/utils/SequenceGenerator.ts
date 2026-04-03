/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SystemMetrics } from '../types/index.ts';

export class SequenceGenerator {
  private history: Map<string, SystemMetrics[]> = new Map();
  private sequenceLength = 10;

  public addMetrics(metrics: SystemMetrics) {
    const nodeId = metrics.nodeId;
    if (!this.history.has(nodeId)) {
      this.history.set(nodeId, []);
    }
    
    const nodeHistory = this.history.get(nodeId)!;
    nodeHistory.push(metrics);
    
    if (nodeHistory.length > this.sequenceLength * 2) {
      nodeHistory.shift();
    }
  }

  public getLatestSequence(nodeId: string): number[][] | null {
    const nodeHistory = this.history.get(nodeId);
    if (!nodeHistory || nodeHistory.length < this.sequenceLength) {
      return null;
    }
    
    return nodeHistory.slice(-this.sequenceLength).map(m => this.normalize(m));
  }

  public getAllSequences(): number[][][] {
    const allSequences: number[][][] = [];
    
    for (const [nodeId, history] of this.history.entries()) {
      if (history.length >= this.sequenceLength) {
        for (let i = 0; i <= history.length - this.sequenceLength; i++) {
          allSequences.push(history.slice(i, i + this.sequenceLength).map(m => this.normalize(m)));
        }
      }
    }
    
    return allSequences;
  }

  private normalize(metrics: SystemMetrics): number[] {
    return [
      metrics.cpuUsage / 100,
      metrics.memoryUsage / 100,
      metrics.latency / 1000,
      metrics.requestCount / 500,
      metrics.errorCount / 10,
    ];
  }
}
