// src/module/unitprogress/presentation/dtos/update-unit-progress.dto.ts

import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsDateString } from 'class-validator';

export class UpdateUnitProgressDto {
  @ApiPropertyOptional({ example: false, description: 'Indica si la unidad está completada' })
  @IsBoolean()
  @IsOptional()
  completed?: boolean;

  @ApiPropertyOptional({ example: true, description: 'Indica si la unidad está desbloqueada' })
  @IsBoolean()
  @IsOptional()
  unlocked?: boolean;

  @ApiPropertyOptional({
    example: '2025-07-17T14:32:00.000Z',
    description: 'Fecha y hora en que la unidad fue completada',
  })
  @IsDateString()
  @IsOptional()
  completedAt?: Date;
}
