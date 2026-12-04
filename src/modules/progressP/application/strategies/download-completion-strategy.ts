import { BadRequestException, ForbiddenException, Injectable, Inject } from '@nestjs/common';
import { CompletionStrategy } from '../../domain/completion-strategy';
import { PROGRESS_REPOSITORY, ProgressRepository } from '../../domain/progress-repository';
//cambiar el subtopic import to match the new path
import { Subtopic } from 'src/modules/subtopic/domain/subtopic.entity';
import { Progress } from '../../domain/progress.entity';

@Injectable()
export class DownloadCompletionStrategy implements CompletionStrategy {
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
		payload?: { downloadUrl: string };
	}): Promise<Progress> {
		const { userId, courseId, unitId, topicId, subtopic, payload } = params;

		if (!payload?.downloadUrl) {
			throw new BadRequestException('Se requiere la url de descarga para completar este subtópico.');
		}

		if (payload.downloadUrl !== subtopic.downloadUrl) {
			throw new ForbiddenException('Descarga inválida o no autorizada');
		}

		return await this.progressRepo.markSubtopicAsCompleted(
			userId,
			courseId,
			unitId,
			topicId,
			subtopic.id.toString(),
		);
	}
}
