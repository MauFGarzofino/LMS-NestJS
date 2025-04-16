import { Expose } from 'class-transformer';

export class TopicProgressResponseDto {
	@Expose()
	topicId: string;

	@Expose()
	completed: boolean;

	@Expose()
	score?: number;

	@Expose()
	completedAt?: Date;
}
