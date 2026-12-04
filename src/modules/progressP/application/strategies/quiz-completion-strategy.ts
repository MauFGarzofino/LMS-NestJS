import { Injectable, Inject, BadRequestException } from '@nestjs/common';
import { CompletionStrategy } from '../../domain/completion-strategy';
import { PROGRESS_REPOSITORY, ProgressRepository } from '../../domain/progress-repository';

//cambiar el subtopic import to match the new path
import { Subtopic } from 'src/modules/subtopic/domain/subtopic.entity';
import { Progress } from '../../domain/progress.entity';

@Injectable()
export class QuizCompletionStrategy implements CompletionStrategy {
	constructor(
		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressRepository,
	) {}

	async validateAndComplete(params: {
		userId: string;
		courseId: string;
		unitId: string;
		topicId: string;
		subtopic: Subtopic;
		payload?: any;
	}): Promise<Progress> {
		const { userId, courseId, unitId, topicId, subtopic, payload } = params;
		const score = payload?.score;

		if (score !== 100) {
			throw new BadRequestException('Puntaje insuficiente para completar el subtópico.');
		}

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
