import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CompletionStrategy } from '../../domain/interfaces/completion-strategy';
import { PROGRESS_REPOSITORY, ProgressRepositoryInterface } from '../../domain/interfaces/progress-repository';
import { Progress } from '../../domain/entities/progress.entity';
import { Subtopic } from 'src/modules/courses/domain/entities/subtopic.entity';

@Injectable()
export class AutomaticCompletionStrategy implements CompletionStrategy {
	constructor(
		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressRepositoryInterface,
	) {}

	async validateAndComplete(params: {
		userId: string;
		courseId: string;
		unitId: string;
		topicId: string;
		subtopic: Subtopic;
	}): Promise<Progress> {
		const { userId, courseId, unitId, topicId, subtopic } = params;

		const progress = await this.progressRepo.markSubtopicAsCompleted(
			userId,
			courseId,
			unitId,
			topicId,
			subtopic.id.toString(),
		);

		return progress;
	}
}
