import { Expose } from 'class-transformer';

export class SubtopicProgressResponseDto {
	@Expose()
	subtopicId: string;

	@Expose()
	completed: boolean;

	@Expose()
	completedAt?: Date;
}
