import { IsBooleanString, IsOptional } from 'class-validator';

export class CreatePredictionDto {
  @IsOptional()
  @IsBooleanString()
  use_rembg?: string;

  @IsOptional()
  @IsBooleanString()
  use_tta?: string;
}
