// src/module/unitprogress/presentation/mappers/unit-progress.mapper.ts

import { UnitProgress } from '../../domain/unit-progress.entity';
import { UnitProgressResponseDto } from '../dtos/unit-progress-response.dto';

export function mapToUnitProgressResponseDto(entity: UnitProgress): UnitProgressResponseDto {
  return {
    unit_id: entity.unit_id,
    completed: entity.completed,
    unlocked: entity.unlocked,
    completedAt: entity.completedAt ?? undefined,
  };
}
