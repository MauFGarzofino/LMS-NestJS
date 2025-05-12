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
		this.options = (partial?.options ?? []).map((opt) => new QuestionOption(opt));
	}
}

export class Quiz {
	_id?: string;
	title: string;
	questions: Question[];
	isActive: boolean;
	createdBy?: string;

	constructor(partial: Partial<Quiz>) {
		this._id = partial._id ?? '';
		this.title = partial.title ?? '';
		this.questions = (partial.questions ?? []).map((q) => new Question(q));
		this.isActive = partial.isActive ?? true;
		this.createdBy = partial.createdBy ?? '';
	}
}

export class PublicQuestionOption {
	text: string;

	constructor(partial: Partial<PublicQuestionOption>) {
		this.text = partial.text ?? '';
	}
}

export class PublicQuestion {
	questionText: string;
	options: PublicQuestionOption[];

	constructor(partial: Partial<PublicQuestion>) {
		this.questionText = partial.questionText ?? '';
		this.options = (partial.options ?? []).map((o) => new PublicQuestionOption(o));
	}
}

export class PublicQuiz {
	_id?: string;
	title: string;
	questions: PublicQuestion[];
	isActive: boolean;

	constructor(partial: Partial<PublicQuiz>) {
		this._id = partial._id ?? '';
		this.title = partial.title ?? '';
		this.questions = (partial.questions ?? []).map((q) => new PublicQuestion(q));
		this.isActive = partial.isActive ?? true;
	}
}
