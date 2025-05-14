import { Injectable, Inject, BadRequestException, NotFoundException } from '@nestjs/common';
import { TopicProgress } from '../../domain/entities/topic-progress.entity';
import { CompletionStrategy } from '../../domain/interfaces/completion-strategy';
import { PROGRESS_REPOSITORY, ProgressServiceInterface } from '../../domain/interfaces/progress-service.interface';

@Injectable()
export class QuizCompletionStrategy implements CompletionStrategy {
	constructor(
		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressServiceInterface,
	) {}

	async validateAndComplete(
		userId: string,
		courseId: string,
		unitId: string,
		topicId: string,
		score?: number,
	): Promise<TopicProgress> {
		if (typeof score !== 'number' || score < 60) {
			throw new BadRequestException('Puntaje insuficiente para completar el tópico.');
		}

		const progress = await this.progressRepo.findByUserAndCourse(userId, courseId);
		if (!progress) throw new NotFoundException('No estás inscrito en este curso');

		const topicProgress = await this.progressRepo.markTopicCompleted(progress._id.toString(), unitId, topicId, score);

		return topicProgress;
	}
}
