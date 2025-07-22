import { IsBoolean, IsString, IsOptional, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSubtopicProgressDto {
  @ApiProperty({
    example: 'ABCDE_SUBTOPICO_KLMNOPQRST',
    description: 'ID personalizado del subtopic',
  })
  @IsString()
  @Matches(/^[A-Za-z0-9]{5}_SUBTOPICO_[A-Za-z0-9]{10}$/, {
    message:
      'El subtopicId debe tener el formato: XXXXX_SUBTOPICO_XXXXXXXXXX',
  })
  subtopicId: string;

  @ApiProperty()
  @IsString()
  subtopicSlug: string;

  @ApiProperty()
  @IsBoolean()
  completed: boolean;

  @ApiProperty()
  @IsBoolean()
  unlocked: boolean;
}
