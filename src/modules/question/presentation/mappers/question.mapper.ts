import { plainToInstance } from 'class-transformer';
import { Question } from '../../domain/question.entity';
import { GetQuestionDto } from '../dtos/get-question.dto';

export function mapToGetQuestionDto(question: Question): GetQuestionDto {
  return plainToInstance(GetQuestionDto, question, {
    excludeExtraneousValues: true,
  });
}
