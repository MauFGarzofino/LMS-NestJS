import { Topic } from '../../domain/topic.entity';
import { GetTopicDto } from '../dtos/get-topic.dto';

export function mapToGetTopicDto(topic: Topic): GetTopicDto {
    const { id, title, slug, description, order, unidadId } = topic;
    return { id, title, slug, description, order, unidadId };
}