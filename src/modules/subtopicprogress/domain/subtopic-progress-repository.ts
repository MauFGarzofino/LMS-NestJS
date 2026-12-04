import { SubtopicProgress } from './subtopic-progress.entity';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

export const SUBTOPIC_PROGRESS_REPOSITORY = 'SubtopicProgressRepository';

export interface SubtopicProgressRepository {
  findAll(page: number, limit: number): Promise<PaginationResult<SubtopicProgress>>;
  findOne(subtopicId: string): Promise<SubtopicProgress | undefined>;
  create(option: Partial<SubtopicProgress>): Promise<SubtopicProgress>;
  update(subtopicId: string, option: Partial<SubtopicProgress>): Promise<SubtopicProgress>;
  delete(subtopicId: string): Promise<SubtopicProgress>;
}