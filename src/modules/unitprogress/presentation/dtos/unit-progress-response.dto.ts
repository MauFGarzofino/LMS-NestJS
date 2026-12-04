// src/module/unitprogress/presentation/dtos/unit-progress-response.dto.ts

import { ApiProperty } from '@nestjs/swagger';

export class UnitProgressResponseDto {
  @ApiProperty({
    example: 'ABCDE_UNIT_1234567890',
    description: 'ID personalizado de la unidad',
  })
  unit_id: string;


  @ApiProperty({ example: false, description: 'Indica si la unidad está completada' })
  completed: boolean;

  @ApiProperty({ example: true, description: 'Indica si la unidad está desbloqueada' })
  unlocked: boolean;

  @ApiProperty({
    example: '2025-07-17T14:32:00.000Z',
    description: 'Fecha y hora en que la unidad fue completada',
    required: false,
    nullable: true,
  })
  completedAt?: Date;
}
