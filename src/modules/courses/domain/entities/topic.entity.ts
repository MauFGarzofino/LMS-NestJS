export class QuestionOption {
	text: string;
	isCorrect: boolean;

	constructor(partial?: Partial<QuestionOption>) {
		this.text = partial?.text ?? '';
		this.isCorrect = partial?.isCorrect ?? false;
	}
}

export class Question {
	questionText: string;
	options: QuestionOption[];

	constructor(partial?: Partial<Question>) {
		this.questionText = partial?.questionText ?? '';
		this.options = (partial?.options ?? []).map(
			(opt) => new QuestionOption(opt),
		);
	}
}

export class Topic {
	_id?: string;
	title: string;
	type: 'texto' | 'video' | 'quiz' | 'download';
	completionType: 'automatic' | 'quiz' | 'download';
	content?: string;
	videoUrl?: string;
	downloadUrl?: string;
	questions: Question[];
	order: number;
	completed: boolean;

	constructor(partial: Partial<Topic>) {
		this._id = partial._id ?? '';
		this.title = partial.title ?? '';
		this.type = partial.type ?? 'texto';
		this.completionType = partial.completionType ?? 'automatic';
		this.content = partial.content ?? '';
		this.videoUrl = partial.videoUrl ?? '';
		this.downloadUrl = partial.downloadUrl ?? '';
		this.questions = (partial.questions ?? []).map((q) => new Question(q));
		this.order = partial.order ?? 0;
		this.completed = partial.completed ?? false;
	}
}
