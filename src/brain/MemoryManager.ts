/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { v4 as uuidv4 } from 'uuid';
import { SystemLog, AnomalyEvent } from '../types/index.ts';
import { logger } from '../utils/Logger.ts';

export interface MemoryEntry {
  id: string;
  content: string;
  embedding: number[];
  metadata: any;
  timestamp: number;
}

export class MemoryManager {
  private memories: MemoryEntry[] = [];
  private maxMemories = 5000;

  constructor() {}

  private async generateEmbedding(text: string): Promise<number[]> {
    // Simple mock embedding for sandbox performance
    // In production, use a real embedding model like OpenAI or SentenceTransformers
    const embedding = new Array(128).fill(0).map(() => Math.random());
    const words = text.toLowerCase().split(/\s+/);

    // Add some deterministic values based on keywords
    if (words.includes('anomaly')) embedding[0] = 1;
    if (words.includes('critical')) embedding[1] = 1;
    if (words.includes('cpu')) embedding[2] = 1;
    if (words.includes('memory')) embedding[3] = 1;
    if (words.includes('restart')) embedding[4] = 1;

    return embedding;
  }

  public async addMemory(content: string, metadata: any) {
    const embedding = await this.generateEmbedding(content);
    const entry: MemoryEntry = {
      id: uuidv4(),
      content,
      embedding,
      metadata,
      timestamp: Date.now(),
    };

    this.memories.push(entry);
    if (this.memories.length > this.maxMemories) {
      this.memories.shift();
    }

    logger.log('DEBUG', 'Memory added to vector store', { id: entry.id, length: content.length });
    return entry;
  }

  public async search(query: string, limit: number = 5): Promise<MemoryEntry[]> {
    const queryEmbedding = await this.generateEmbedding(query);

    const results = this.memories
      .map(m => ({
        ...m,
        score: this.cosineSimilarity(queryEmbedding, m.embedding),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    return results;
  }

  private cosineSimilarity(v1: number[], v2: number[]): number {
    let dotProduct = 0;
    let m1 = 0;
    let m2 = 0;
    for (let i = 0; i < v1.length; i++) {
      dotProduct += v1[i] * v2[i];
      m1 += v1[i] * v1[i];
      m2 += v2[i] * v2[i];
    }
    return dotProduct / (Math.sqrt(m1) * Math.sqrt(m2));
  }

  public getRecentMemories(count: number = 10): MemoryEntry[] {
    return this.memories.slice(-count);
  }
}
