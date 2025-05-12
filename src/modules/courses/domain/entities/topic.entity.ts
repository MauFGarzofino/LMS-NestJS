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
		this.order = partial.order ?? 0;
		this.completed = partial.completed ?? false;

		if (partial.content && partial.content.trim() !== '') {
			this.content = partial.content;
		}

		if (partial.videoUrl && partial.videoUrl.trim() !== '') {
			this.videoUrl = partial.videoUrl;
		}

		if (partial.downloadUrl && partial.downloadUrl.trim() !== '') {
			this.downloadUrl = partial.downloadUrl;
		}

		if (partial.quizId) {
			this.quizId = partial.quizId;
		}
	}
}
