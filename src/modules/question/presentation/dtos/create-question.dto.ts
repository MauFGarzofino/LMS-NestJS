import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID } from 'class-validator';

export class CreateQuestionDto {
  @ApiProperty({ example: '¿Cuál es la afirmación correcta?' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'Selecciona la opción más adecuada sobre la lógica formal.' })
  @IsString()
  questionText: string;

//   @ApiProperty({ example: '8d983e3b-8452-4d84-9a02-b5b46d1b0b3f', description: 'ID del subtopic al que pertenece la pregunta' })
//   @IsUUID('4')
//   subtopicId: string;
}
