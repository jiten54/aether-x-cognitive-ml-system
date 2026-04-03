/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { v4 as uuidv4 } from 'uuid';
import { logger } from './Logger.ts';

export interface VectorEntry {
  id: string;
  content: string;
  embedding: number[];
  metadata: any;
  timestamp: number;
}

export class VectorStore {
  private entries: VectorEntry[] = [];
  private maxEntries = 2000;

  constructor() {}

  private async generateEmbedding(text: string): Promise<number[]> {
    // Local embedding simulation (no external API)
    // In a real production system, this would use a local model like SentenceTransformers
    const embedding = new Array(64).fill(0).map(() => Math.random());
    const words = text.toLowerCase().split(/\s+/);

    // Add some deterministic values based on keywords for basic similarity
    const keywords = ['anomaly', 'critical', 'cpu', 'memory', 'restart', 'scale', 'error', 'latency'];
    keywords.forEach((keyword, index) => {
      if (words.includes(keyword)) {
        embedding[index % embedding.length] = 1.0;
      }
    });

    return embedding;
  }

  public async addEntry(content: string, metadata: any) {
    const embedding = await this.generateEmbedding(content);
    const entry: VectorEntry = {
      id: uuidv4(),
      content,
      embedding,
      metadata,
      timestamp: Date.now(),
    };

    this.entries.push(entry);
    if (this.entries.length > this.maxEntries) {
      this.entries.shift();
    }

    logger.log('DEBUG', 'Vector entry added', { id: entry.id });
    return entry;
  }

  public async search(query: string, limit: number = 5): Promise<VectorEntry[]> {
    const queryEmbedding = await this.generateEmbedding(query);

    const results = this.entries
      .map(entry => {
        const similarity = this.cosineSimilarity(queryEmbedding, entry.embedding);
        
        // Time decay factor: e^(-lambda * t)
        const hoursSinceEntry = (Date.now() - entry.timestamp) / (1000 * 60 * 60);
        const decay = Math.exp(-0.05 * hoursSinceEntry);
        
        return {
          ...entry,
          score: similarity * decay,
        };
      })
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
    const magnitude = Math.sqrt(m1) * Math.sqrt(m2);
    return magnitude === 0 ? 0 : dotProduct / magnitude;
  }
}

export const vectorStore = new VectorStore();
