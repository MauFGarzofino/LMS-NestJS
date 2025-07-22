import { TopicProgress } from '../../domain/topic-progress.entity';
import { TopicProgressResponseDto } from '../dtos/topic-progress-response.dto';

export function mapToTopicProgressResponseDto(entity: TopicProgress): TopicProgressResponseDto {
  return {
    topic_id: entity.topic_id,
    topic_slug: entity.topic_slug,
    completed: entity.completed,
    unlocked: entity.unlocked,
    completedAt: entity.completedAt ?? undefined,
  };
}

