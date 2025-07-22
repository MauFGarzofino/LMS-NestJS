import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, Matches } from 'class-validator';

export class CreateTopicProgressDto {
  @ApiProperty({
    example: 'ABCDE_TEMA_KLMNOPQRST',
    description: 'ID personalizado del topic',
  })
  @IsString()
  @Matches(/^[A-Za-z0-9]{5}_TEMA_[A-Za-z0-9]{10}$/, {
    message: 'El topic_id debe tener el formato: XXXXX_TEMA_XXXXXXXXXX',
  })
  topic_id: string;

  @ApiProperty({
    example: 'introduccion-a-la-logica',
    description: 'Slug del topic',
  })
  @IsString()
  topic_slug: string;

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  @IsBoolean()
  completed?: boolean;

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  @IsBoolean()
  unlocked?: boolean;

  @ApiProperty({
    example: '2025-07-16T18:23:00.000Z',
    required: false,
    nullable: true,
  })
  @IsOptional()
  completedAt?: Date;
}
