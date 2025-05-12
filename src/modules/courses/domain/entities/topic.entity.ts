export class Topic {
	_id?: string;
	title: string;
	type: 'texto' | 'video' | 'quiz' | 'download';
	completionType: 'automatic' | 'quiz' | 'download';
	content?: string;
	videoUrl?: string;
	downloadUrl?: string;
	quizId?: string;
	order: number;
	completed: boolean;

	constructor(partial: Partial<Topic>) {
		if (partial._id) this._id = partial._id;
		this.title = partial.title ?? '';
		this.type = partial.type ?? 'texto';
		this.completionType = partial.completionType ?? 'automatic';
		this.content = partial.content ?? '';
		this.videoUrl = partial.videoUrl ?? '';
		this.downloadUrl = partial.downloadUrl ?? '';
		this.quizId = partial.quizId ?? '';
		this.order = partial.order ?? 0;
		this.completed = partial.completed ?? false;
	}
}
