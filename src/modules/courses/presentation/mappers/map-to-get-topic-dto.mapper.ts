import { plainToInstance } from 'class-transformer';
import { Topic } from '../../domain/entities/topic.entity';
import { GetTopicDto } from '../dtos/topic/get-topic.dto';
import { mapToGetSubtopicDto } from './map-to-get-subtopic-dto.mapper';

export function mapToGetTopicDto(topic: Topic): GetTopicDto {
	return {
		...plainToInstance(GetTopicDto, topic, {
			excludeExtraneousValues: true,
		}),
		_id: topic._id?.toString?.() || '',
		subtopics: (topic.subtopics ?? []).map(mapToGetSubtopicDto),
	};
}
