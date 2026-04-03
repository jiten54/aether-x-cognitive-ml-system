/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SystemMetrics, FailurePattern, AnomalySeverity } from '../types/index.ts';
import { logger } from '../utils/Logger.ts';

export class PatternDetector {
  public detect(metrics: SystemMetrics): FailurePattern | null {
    // 1. Resource Exhaustion: High CPU + High Latency + Errors
    if (metrics.cpuUsage > 85 && metrics.latency > 400 && metrics.errorCount > 5) {
      return {
        type: 'RESOURCE_EXHAUSTION',
        severity: AnomalySeverity.CRITICAL,
        description: 'High CPU and latency with increasing errors indicates resource saturation.',
      };
    }

    // 2. Network Bottleneck: Low CPU + High Latency
    if (metrics.cpuUsage < 30 && metrics.latency > 800) {
      return {
        type: 'NETWORK_BOTTLENECK',
        severity: AnomalySeverity.HIGH,
        description: 'High latency with low CPU usage suggests a network-level bottleneck.',
      };
    }

    // 3. Memory Leak: High Memory + Stable CPU
    if (metrics.memoryUsage > 90 && metrics.cpuUsage < 70) {
      return {
        type: 'MEMORY_LEAK',
        severity: AnomalySeverity.HIGH,
        description: 'High memory usage with stable CPU suggests a potential memory leak.',
      };
    }

    // 4. Service Degradation: Moderate CPU + Moderate Latency + Errors
    if (metrics.cpuUsage > 50 && metrics.latency > 200 && metrics.errorCount > 2) {
      return {
        type: 'SERVICE_DEGRADATION',
        severity: AnomalySeverity.MEDIUM,
        description: 'Moderate resource usage with errors suggests service-level degradation.',
      };
    }

    return null;
  }
}
