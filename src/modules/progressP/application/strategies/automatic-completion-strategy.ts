import { Inject, Injectable } from '@nestjs/common';
import { CompletionStrategy } from '../../domain/completion-strategy';
import { PROGRESS_REPOSITORY, ProgressRepository } from '../../domain/progress-repository';
import { Progress } from '../../domain/progress.entity';
//cambiar el subtopic import to match the new path
import { Subtopic } from 'src/modules/subtopic/domain/subtopic.entity';

@Injectable()
export class AutomaticCompletionStrategy implements CompletionStrategy {
	constructor(
		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressRepository,
	) { }

	async validateAndComplete(params: {
		userId: string;
		courseId: string;
		unitId: string;
		topicId: string;
		subtopic: Subtopic;
		payload?: any; // <- aquí está la solución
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
