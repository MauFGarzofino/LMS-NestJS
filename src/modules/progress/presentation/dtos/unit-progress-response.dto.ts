import { Expose, Type } from 'class-transformer';
import { TopicProgressResponseDto } from './topic-progress-response.dto';

export class UnitProgressResponseDto {
	@Expose()
	unitId: string;

	@Expose()
	completed: boolean;

	@Expose()
	@Type(() => TopicProgressResponseDto)
	topics: TopicProgressResponseDto[];
}
