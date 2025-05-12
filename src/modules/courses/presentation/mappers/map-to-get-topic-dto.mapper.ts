import { plainToInstance } from 'class-transformer';
import { Topic } from '../../domain/entities/topic.entity';
import { GetTopicDto } from '../dtos/topic/get-topic.dto';

export function mapToGetTopicDto(topic: Topic): GetTopicDto {
	return {
		...plainToInstance(GetTopicDto, topic, {
			excludeExtraneousValues: true,
		}),
		_id: topic._id?.toString?.() || '',
		quizId: topic.quizId?.toString?.(),
	};
}
