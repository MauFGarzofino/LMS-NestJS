import { Subtopic } from '../../domain/subtopic.entity';
import { GetSubtopicDto } from '../dtos/get-subtopic.dto'

export function mapToGetSubtopicDto(subtopic: Subtopic): GetSubtopicDto {
  const {
    id,
    title,
    slug,
    description,
    order,
    type,
    completionType,
    videoUrl,
    downloadUrl,
    content,
    topicId,
  } = subtopic;

  return {
    id,
    title,
    slug,
    description,
    order,
    type,
    completionType,
    videoUrl,
    downloadUrl,
    content,
    topicId,
  };
}