import { Injectable, BadRequestException } from '@nestjs/common';
//cambiar el enum import to match the new path
import { SubtopicCompletionType } from 'src/modules/subtopic/domain/subtopic.enums';
import { CompletionStrategy } from '../../domain/completion-strategy';
import { AutomaticCompletionStrategy } from './automatic-completion-strategy';
import { QuizCompletionStrategy } from './quiz-completion-strategy';
import { DownloadCompletionStrategy } from './download-completion-strategy';

@Injectable()
export class CompletionStrategyFactory {
	constructor(
		private readonly automatic: AutomaticCompletionStrategy,
		private readonly quiz: QuizCompletionStrategy,
		private readonly download: DownloadCompletionStrategy,
	) {}

	getStrategy(type: SubtopicCompletionType): CompletionStrategy {
		switch (type) {
			case SubtopicCompletionType.AUTOMATIC:
				return this.automatic;
			case SubtopicCompletionType.QUIZ:
				return this.quiz;
			case SubtopicCompletionType.DOWNLOAD:
				return this.download;
			default:
				throw new BadRequestException(`Tipo de completado no soportado: ${type}`);
		}
	}
}
