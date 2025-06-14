import { plainToInstance } from 'class-transformer';
import { Subtopic } from '../../domain/entities/subtopic.entity';
import { GetSubtopicDto } from '../dtos/subtopic/get-subtopic.dto';

export function mapToGetSubtopicDto(subtopic: Subtopic): GetSubtopicDto {
	return {
		...plainToInstance(GetSubtopicDto, subtopic, {
			excludeExtraneousValues: true,
		}),
		_id: subtopic._id?.toString?.() || '',
	};
}
