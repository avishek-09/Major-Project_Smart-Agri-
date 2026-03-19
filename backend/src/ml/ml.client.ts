import { Injectable, InternalServerErrorException } from '@nestjs/common';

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
  private readonly baseUrl = process.env.ML_SERVICE_URL || 'http://localhost:8001';

  async predict(file: Express.Multer.File, useRembg = false, useTta = false): Promise<MlPredictionResult> {
    const form = new FormData();
    // Convert Node Buffer to Uint8Array for Blob compatibility in TypeScript.
    form.append('file', new Blob([new Uint8Array(file.buffer)]), file.originalname);
    form.append('use_rembg', String(useRembg));
    form.append('use_tta', String(useTta));

    const response = await fetch(`${this.baseUrl}/predict`, {
      method: 'POST',
      body: form,
    });

    if (!response.ok) {
      const msg = await response.text();
      throw new InternalServerErrorException(`ML predict failed: ${msg}`);
    }

    return (await response.json()) as MlPredictionResult;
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
