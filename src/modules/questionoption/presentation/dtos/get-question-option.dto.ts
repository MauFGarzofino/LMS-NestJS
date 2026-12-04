import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class GetQuestionOptionDto {
  @ApiProperty()
  @Expose()
  id: string;

  @ApiProperty()
  @Expose()
  text: string;

  @ApiProperty()
  @Expose()
  isCorrect: boolean;
}
