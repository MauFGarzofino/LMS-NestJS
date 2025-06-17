import { Injectable, Inject, BadRequestException, NotFoundException } from '@nestjs/common';
import { CompletionStrategy } from '../../domain/interfaces/completion-strategy';
import { PROGRESS_REPOSITORY, ProgressRepositoryInterface } from '../../domain/interfaces/progress-repository';
import { Subtopic } from 'src/modules/courses/domain/entities/subtopic.entity';
import { Progress } from '../../domain/entities/progress.entity';

@Injectable()
export class QuizCompletionStrategy implements CompletionStrategy {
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
