import { QuestionOption } from './question-option.entity';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

export const QUESTION_OPTIONS_REPOSITORY = 'QuestionOptionsRepository';

export interface QuestionOptionRepository {
  findAll(page: number, limit: number): Promise<PaginationResult<QuestionOption>>;
  findOne(id: string): Promise<QuestionOption>;
  create(option: Partial<QuestionOption>): Promise<QuestionOption>;
  update(id: string, option: Partial<QuestionOption>): Promise<QuestionOption>;
  delete(id: string): Promise<QuestionOption>;
}
