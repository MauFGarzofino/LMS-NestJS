import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';

export class UpdateTopicProgressDto {
  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @IsBoolean()
  completed?: boolean;

  @ApiProperty({ example: true, required: false })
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
