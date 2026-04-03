/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { v4 as uuidv4 } from 'uuid';
import { SystemLog } from '../types/index.ts';

export class Logger {
  private static instance: Logger;
  private logs: SystemLog[] = [];
  private maxLogs = 1000;

  private constructor() {}

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  public log(level: SystemLog['level'], message: string, metadata?: Record<string, any>) {
    const logEntry: SystemLog = {
      id: uuidv4(),
      timestamp: Date.now(),
      level,
      message,
      metadata,
    };

    this.logs.push(logEntry);
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }

    console.log(`[${new Date(logEntry.timestamp).toISOString()}] [${level}] ${message}`, metadata || '');
    return logEntry;
  }

  public getRecentLogs(count: number = 50): SystemLog[] {
    return this.logs.slice(-count);
  }

  public getAllLogs(): SystemLog[] {
    return [...this.logs];
  }
}

export const logger = Logger.getInstance();
