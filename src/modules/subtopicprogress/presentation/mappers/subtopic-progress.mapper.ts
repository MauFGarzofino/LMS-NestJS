import { SubtopicProgress } from '../../domain/subtopic-progress.entity';
import { SubtopicProgressResponseDto } from '../dtos/subtopic-progress-response.dto';

export function mapToSubtopicProgressResponseDto(entity: SubtopicProgress): SubtopicProgressResponseDto {
  return {
    subtopicId: entity.subtopic_id,
    subtopicSlug: entity.subtopic_slug,
    completed: entity.completed,
    unlocked: entity.unlocked,
    completedAt: entity.completedAt,
  };
}
