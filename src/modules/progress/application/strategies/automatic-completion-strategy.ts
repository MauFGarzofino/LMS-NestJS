import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PROGRESS_REPOSITORY, ProgressServiceInterface } from '../../domain/interfaces/progress-service.interface';
import { CompletionStrategy } from '../../domain/interfaces/completion-strategy';
import { TopicProgress } from '../../domain/entities/topic-progress.entity';

@Injectable()
export class AutomaticCompletionStrategy implements CompletionStrategy {
	constructor(
		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressServiceInterface,
	) {}

	async validateAndComplete(userId: string, courseId: string, unitId: string, topicId: string): Promise<TopicProgress> {
		const progress = await this.progressRepo.findByUserAndCourse(userId, courseId);
		if (!progress) throw new NotFoundException('No estás inscrito en este curso');

		const topicProgress = await this.progressRepo.markTopicCompleted(progress._id.toString(), unitId, topicId);

		return topicProgress;
	}
}
