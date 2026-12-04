// src/module/progress/presentation/mappers/progress.mapper.ts

import { Progress } from '../../domain/progress.entity';
import { ProgressResponseDto } from '../dtos/progress-response.dto';
import { plainToInstance } from 'class-transformer';

export function mapToProgressResponseDto(progress: Progress): ProgressResponseDto {
  return plainToInstance(ProgressResponseDto, progress);
}
