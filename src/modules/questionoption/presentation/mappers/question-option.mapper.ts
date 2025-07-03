import { plainToInstance } from 'class-transformer';
import { QuestionOption } from '../../domain/question-option.entity';
import { GetQuestionOptionDto } from '../dtos/get-question-option.dto';

export function mapToGetQuestionOptionDto(option: QuestionOption): GetQuestionOptionDto {
  return plainToInstance(GetQuestionOptionDto, option, { excludeExtraneousValues: true });
}
