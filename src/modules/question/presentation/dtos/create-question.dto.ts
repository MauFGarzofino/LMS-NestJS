import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID, Matches } from 'class-validator';

export class CreateQuestionDto {
  @ApiProperty({ example: '¿Cuál es la afirmación correcta?' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'Selecciona la opción más adecuada sobre la lógica formal.' })
  @IsString()
  questionText: string;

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
}
