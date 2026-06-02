import { Injectable, InternalServerErrorException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

export interface MlPredictionResult {
  top: {
    plant: string;
    condition: string;
    confidence: number;
  };
  top5: Array<{
    rank: number;
    plant: string;
    condition: string;
    confidence: number;
  }>;
}

export interface MlRecommendationResult {
  recommendation: string;
  source_model: string;
}

@Injectable()
export class MlClient {
  private readonly baseUrl = process.env.ML_SERVICE_URL || 'http://localhost:8000';

  async predict(file: Express.Multer.File, useRembg = false, useTta = false): Promise<MlPredictionResult> {
    try {
      const form = new FormData();
      // Convert Node Buffer to Uint8Array for Blob compatibility in TypeScript.
      // Include the MIME type so the ML service recognizes it as an image.
      form.append('file', new Blob([new Uint8Array(file.buffer)], { type: file.mimetype }), file.originalname);
      form.append('use_rembg', String(useRembg));
      form.append('use_tta', String(useTta));

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 60000); // 60 second timeout

      try {
        const response = await fetch(`${this.baseUrl}/predict`, {
          method: 'POST',
          body: form,
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          const msg = await response.text();
          throw new InternalServerErrorException(`ML predict failed: ${msg}`);
        }

        return (await response.json()) as MlPredictionResult;
      } finally {
        clearTimeout(timeoutId);
      }
    } catch (error) {
      if (error instanceof Error) {
        throw new InternalServerErrorException(`ML service error: ${error.message}`);
      }
      throw new InternalServerErrorException('ML service error: Unknown error');
    }
  }

  async recommend(plant: string, condition: string): Promise<MlRecommendationResult> {
    const response = await fetch(`${this.baseUrl}/recommendation`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ plant, condition }),
    });

    if (!response.ok) {
      const msg = await response.text();
      throw new InternalServerErrorException(`ML recommendation failed: ${msg}`);
    }

    return (await response.json()) as MlRecommendationResult;
  }
}
