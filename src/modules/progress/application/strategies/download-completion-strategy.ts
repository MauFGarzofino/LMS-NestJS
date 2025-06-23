import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { Inject } from '@nestjs/common';
import { CompletionStrategy } from '../../domain/interfaces/completion-strategy';
import { PROGRESS_REPOSITORY, ProgressRepositoryInterface } from '../../domain/interfaces/progress-repository';
import { Subtopic } from 'src/modules/courses/domain/entities/subtopic.entity';
import { Progress } from '../../domain/entities/progress.entity';

@Injectable()
export class DownloadCompletionStrategy implements CompletionStrategy {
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
		payload?: { downloadUrl: string };
	}): Promise<Progress> {
		const { userId, courseId, unitId, topicId, subtopic, payload } = params;

		if (!payload?.downloadUrl) {
			throw new BadRequestException('Se requiere la url de descarga para completar este subtópico.');
		}

		// validación mediante el envío de la url de descarga
		if (!payload?.downloadUrl || payload.downloadUrl !== subtopic.downloadUrl) {
			throw new ForbiddenException('Descarga inválida o no autorizada');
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
