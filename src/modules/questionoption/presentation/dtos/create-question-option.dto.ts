import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsString, IsUUID } from 'class-validator';

export class CreateQuestionOptionDto {
  @ApiProperty({ example: 'La lógica es una ciencia exacta.' })
  @IsString()
  text: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  isCorrect: boolean;

  @ApiProperty({ example: 'e6c7de5d-55a6-4bd3-bc0e-3c3c3d001111' })
  @IsUUID('4')
  questionId: string;
}
