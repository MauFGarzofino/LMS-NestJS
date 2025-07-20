import { Topic } from './topic.entity';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

export const TOPICS_REPOSITORY = 'TopicsRepository';

export interface TopicRepository {
  create(topic: Partial<Topic>): Promise<Topic>;
  findByUnidadId(unidadId: string, page: number, limit: number): Promise<PaginationResult<Topic>>;
  findOne(id: string): Promise<Topic>;
  update(id: string, topic: Partial<Topic>): Promise<Topic>;
  delete(id: string): Promise<Topic>;
}