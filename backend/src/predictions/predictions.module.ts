import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { MlClient } from '../ml/ml.client';
import { PrismaService } from '../prisma.service';
import { PredictionsController } from './predictions.controller';
import { PredictionsService } from './predictions.service';

@Module({
  imports: [AuthModule],
  controllers: [PredictionsController],
  providers: [PredictionsService, PrismaService, MlClient],
})
export class PredictionsModule {}
