/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CognitiveBrain } from '../brain/CognitiveBrain.ts';
import { logger } from '../utils/Logger.ts';

export class BrainService {
  private brain: CognitiveBrain;

  constructor(brain: CognitiveBrain) {
    this.brain = brain;
  }

  public getStatus(): any {
    return this.brain.getSystemStatus();
  }

  public async triggerManualAnomaly(nodeId: string): Promise<any> {
    const metrics = {
      nodeId: nodeId || 'node-0',
      timestamp: Date.now(),
      cpuUsage: 98.5,
      memoryUsage: 99.2,
      latency: 1500.5,
      requestCount: 5,
      errorCount: 50,
    };
    
    logger.log('WARN', 'Manual anomaly triggered', { nodeId });
    // This will be processed by the AnomalyService in the main server loop
    return { message: 'Manual anomaly triggered', metrics };
  }
}
