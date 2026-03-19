import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { MlClient } from '../ml/ml.client';

@Injectable()
export class PredictionsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mlClient: MlClient,
  ) {}

  async createPrediction(file: Express.Multer.File, useRembg: boolean, useTta: boolean, userId: string) {
    const prediction = await this.mlClient.predict(file, useRembg, useTta);
    const top = prediction.top;

    const recommendation = await this.mlClient.recommend(top.plant, top.condition);

    const saved = await this.prisma.prediction.create({
      data: {
        userId,
        imageName: file.originalname,
        plant: top.plant,
        condition: top.condition,
        confidence: top.confidence,
        recommendation: recommendation.recommendation,
        sourceModel: recommendation.source_model,
      },
    });

    return {
      id: saved.id,
      top,
      top5: prediction.top5,
      recommendation: recommendation.recommendation,
      recommendationSource: recommendation.source_model,
      createdAt: saved.createdAt,
    };
  }

  async listPredictions(userId: string) {
    return this.prisma.prediction.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }
}
