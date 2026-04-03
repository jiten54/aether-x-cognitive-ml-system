/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SystemMetrics } from '../types/index.ts';

export class MetricsGenerator {
  private nodeId: string;
  private cpuBase: number;
  private memoryBase: number;
  private latencyBase: number;
  private requestCountBase: number;
  private errorCountBase: number;

  constructor(nodeId: string) {
    this.nodeId = nodeId;
    this.cpuBase = 20 + Math.random() * 30;
    this.memoryBase = 40 + Math.random() * 20;
    this.latencyBase = 50 + Math.random() * 50;
    this.requestCountBase = 100 + Math.random() * 100;
    this.errorCountBase = 0;
  }

  public generate(isAnomaly: boolean = false): SystemMetrics {
    const noise = () => (Math.random() - 0.5) * 10;
    const anomalyBoost = isAnomaly ? 50 + Math.random() * 40 : 0;

    return {
      nodeId: this.nodeId,
      timestamp: Date.now(),
      cpuUsage: Math.min(100, Math.max(0, this.cpuBase + noise() + anomalyBoost)),
      memoryUsage: Math.min(100, Math.max(0, this.memoryBase + noise() + (isAnomaly ? anomalyBoost / 2 : 0))),
      latency: Math.max(10, this.latencyBase + noise() * 2 + (isAnomaly ? anomalyBoost * 5 : 0)),
      requestCount: Math.max(0, Math.floor(this.requestCountBase + noise() * 5 + (isAnomaly ? -anomalyBoost : 0))),
      errorCount: isAnomaly ? Math.floor(Math.random() * 10) + 5 : Math.floor(Math.random() * 2),
    };
  }
}
