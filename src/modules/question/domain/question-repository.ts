import { Question } from './question.entity';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

export const QUESTIONS_REPOSITORY = 'QuestionsRepository';

export interface QuestionRepository {
  findAll(page: number, limit: number): Promise<PaginationResult<Question>>;
  findOne(id: string): Promise<Question>;
  create(question: Partial<Question>): Promise<Question>;
  update(id: string, question: Partial<Question>): Promise<Question>;
  delete(id: string): Promise<Question>;
}
