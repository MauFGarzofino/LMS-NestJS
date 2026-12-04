// src/module/unitprogress/presentation/dtos/create-unit-progress.dto.ts

import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, Matches, IsDateString } from 'class-validator';

export class CreateUnitProgressDto {
  @ApiProperty({
    example: 'ABCDE_UNIT_1234567890',
    description: 'ID personalizado de la unidad',
  })
  @IsString()
  @Matches(/^[A-Za-z0-9]{5}_UNIT_[A-Za-z0-9]{10}$/, {
    message: 'El unit_id debe tener el formato: XXXXX_UNIT_XXXXXXXXXX',
  })
  unit_id: string;


  @ApiProperty({ example: false, description: 'Indica si la unidad está completada', required: false })
  @IsBoolean()
  @IsOptional()
  completed?: boolean;

  @ApiProperty({ example: true, description: 'Indica si la unidad está desbloqueada', required: false })
  @IsBoolean()
  @IsOptional()
  unlocked?: boolean;

  @ApiProperty({
    example: '2025-07-17T14:32:00.000Z',
    description: 'Fecha y hora en que la unidad fue completada',
    required: false,
  })
  @IsDateString()
  @IsOptional()
  completedAt?: Date;
}
