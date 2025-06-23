import { Injectable, BadRequestException } from '@nestjs/common';
import { CompletionType } from 'src/modules/courses/domain/enums/subtopic-type.enum';
import { CompletionStrategy } from '../../domain/interfaces/completion-strategy';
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

	getStrategy(type: CompletionType): CompletionStrategy {
		switch (type) {
			case CompletionType.AUTOMATIC:
				return this.automatic;
			case CompletionType.QUIZ:
				return this.quiz;
			case CompletionType.DOWNLOAD:
				return this.download;
			default:
				throw new BadRequestException(`Tipo de completado no soportado: ${type}`);
		}
	}
}
