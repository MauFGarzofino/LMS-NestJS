import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class GetQuestionDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  @Expose()
  title: string;

  @ApiProperty({ name: 'question_text' })
  @Expose()
  questionText: string;

  @ApiProperty()
  @Expose()
  subtopicId: string;
}
