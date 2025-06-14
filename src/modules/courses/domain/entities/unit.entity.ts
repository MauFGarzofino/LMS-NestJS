import { Topic } from './topic.entity';

export class Unit {
	_id?: string;
	slug: string;
	title: string;
	description?: string;
	order: number;
	topics: Topic[];
	completed: boolean;

	constructor(partial: Partial<Unit>) {
		this._id = partial._id ?? '';
		this.slug = partial.slug ?? '';
		this.title = partial.title ?? '';
		this.description = partial.description ?? '';
		this.order = partial.order ?? 0;
		this.topics = (partial.topics ?? []).map((t) => new Topic(t));
		this.completed = partial.completed ?? false;
	}
}
