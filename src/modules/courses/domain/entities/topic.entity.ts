import { Subtopic } from './subtopic.entity';

export class Topic {
	_id?: string;
	title: string;
	slug: string;
	description?: string;
	order: number;
	completed: boolean;
	subtopics: Subtopic[];

	constructor(partial: Partial<Topic>) {
		if (partial._id) this._id = partial._id;

		this.title = partial.title ?? '';
		this.slug = partial.slug ?? '';
		this.description = partial.description ?? '';
		this.order = partial.order ?? 0;
		this.completed = partial.completed ?? false;

		this.subtopics = (partial.subtopics ?? []).map((s) => new Subtopic(s));
	}
}
