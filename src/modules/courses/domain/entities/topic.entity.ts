export class Topic {
	_id?: string;
	title: string;
	type: 'texto' | 'video' | 'quiz';
	content?: string;
	videoUrl?: string;
	order: number;
	requirements?: number[];

	constructor(partial: Partial<Topic>) {
		this._id = partial._id ?? '';
		this.title = partial.title ?? '';
		this.type = partial.type ?? 'texto';
		this.content = partial.content ?? '';
		this.videoUrl = partial.videoUrl ?? '';
		this.order = partial.order ?? 0;
		this.requirements = partial.requirements ?? [];
	}
}
