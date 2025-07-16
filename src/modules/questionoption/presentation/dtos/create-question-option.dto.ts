import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsString, IsUUID, Matches } from 'class-validator';

export class CreateQuestionOptionDto {
  @ApiProperty({ example: 'La lógica es una ciencia exacta.' })
  @IsString()
  text: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  isCorrect: boolean;

  @ApiProperty({ example: 'a9Xc3_QUESTION_N8n3Pz2wLd' })
  @Matches(/^[A-Za-z0-9]{5}_QUESTION_[A-Za-z0-9]{10,}$/, {
    message: 'questionId debe tener un formato válido (ej: prefijo_QUESTION_sufijo)',
  })
  questionId: string;
}
