import { Injectable, NotFoundException } from '@nestjs/common';
import { Inject } from '@nestjs/common';
import { TopicProgress } from '../../domain/entities/topic-progress.entity';
import { CompletionStrategy } from '../../domain/interfaces/completion-strategy';
import { PROGRESS_REPOSITORY, ProgressServiceInterface } from '../../domain/interfaces/progress-service.interface';

@Injectable()
export class DownloadCompletionStrategy implements CompletionStrategy {
	constructor(
		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressServiceInterface,
	) {}

	async validateAndComplete(userId: string, courseId: string, unitId: string, topicId: string): Promise<TopicProgress> {
		const progress = await this.progressRepo.findByUserAndCourse(userId, courseId);
		if (!progress) {
			throw new NotFoundException('No estás inscrito en este curso');
		}

		const topicProgress = await this.progressRepo.markTopicCompleted(progress._id.toString(), unitId, topicId);

		if (!topicProgress) {
			throw new NotFoundException('No se pudo completar el tópico');
		}

		return topicProgress;
	}
}
