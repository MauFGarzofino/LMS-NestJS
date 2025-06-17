import { Expose, Type } from 'class-transformer';
import { TopicProgressResponseDto } from './topic-progress-response.dto';

export class UnitProgressResponseDto {
	@Expose()
	unitId: string;

	@Expose()
	unitSlug?: string;

	@Expose()
	completed: boolean;

	@Expose()
	unlocked: boolean;

	@Expose()
	@Type(() => TopicProgressResponseDto)
	topics: TopicProgressResponseDto[];
}
