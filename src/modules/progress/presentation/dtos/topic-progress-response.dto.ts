import { Expose, Type } from 'class-transformer';
import { SubtopicProgressResponseDto } from './subtopic-progress-response.dto';

export class TopicProgressResponseDto {
	@Expose()
	topicId: string;

	@Expose()
	topicSlug?: string;

	@Expose()
	completed: boolean;

	@Expose()
	progress: number;

	@Expose()
	unlocked: boolean;

	@Expose()
	completedAt?: Date;

	@Expose()
	@Type(() => SubtopicProgressResponseDto)
	subtopics: SubtopicProgressResponseDto[];
}
