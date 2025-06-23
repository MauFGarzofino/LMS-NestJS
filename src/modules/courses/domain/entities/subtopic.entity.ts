import { Expose, Type } from 'class-transformer';
import { CompletionType, SubtopicType } from '../enums/subtopic-type.enum';

export class Subtopic {
	id: string;
	title: string;
	description?: string;
	slug: string;
	order: number;
	type: SubtopicType;
	completionType: CompletionType;
	content?: string;
	videoUrl?: string;
	downloadUrl?: string;
	quiz?: Question[];

	constructor(partial: Partial<Subtopic>) {
		this.id = (partial as any).id?.toString?.() ?? (partial as any)._id?.toString?.() ?? '';
		this.title = partial.title ?? '';
		this.description = partial.description ?? '';
		this.slug = partial.slug ?? '';
		this.order = partial.order ?? 0;
		this.type = partial.type ?? SubtopicType.TEXTO;
		this.completionType = partial.completionType ?? CompletionType.AUTOMATIC;

		if (partial.content?.trim()) this.content = partial.content;
		if (partial.videoUrl?.trim()) this.videoUrl = partial.videoUrl;
		if (partial.downloadUrl?.trim()) this.downloadUrl = partial.downloadUrl;

		if (partial.quiz) {
			this.quiz = partial.quiz.map((q) => new Question(q));
		}
	}
}

export class Question {
	@Expose()
	title: string;
	@Expose()
	questionText: string;
	@Expose()
	@Type(() => QuestionOption)
	options: QuestionOption[];

	constructor(partial?: Partial<Question>) {
		this.title = partial?.title ?? '';
		this.questionText = partial?.questionText ?? '';
		this.options = (partial?.options ?? []).map((opt) => new QuestionOption(opt));
	}
}

export class QuestionOption {
	text: string;
	isCorrect: boolean;

	constructor(partial?: Partial<QuestionOption>) {
		this.text = partial?.text ?? '';
		this.isCorrect = partial?.isCorrect ?? false;
	}
}
