import { TopicProgress } from './topic-progress.entity';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

export const TOPIC_PROGRESS_REPOSITORY = 'TopicProgressRepository';

export interface TopicProgressRepository {
  findAll(page: number, limit: number): Promise<PaginationResult<TopicProgress>>;
  findOne(topicId: string): Promise<TopicProgress | undefined>;
  create(option: Partial<TopicProgress>): Promise<TopicProgress>;
  update(topicId: string, option: Partial<TopicProgress>): Promise<TopicProgress>;
  delete(topicId: string): Promise<TopicProgress>;
}
