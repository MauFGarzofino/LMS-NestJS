import { Topic } from './topic.entity';

export class Unit {
	_id?: string;
	title: string;
	description?: string;
	order: number;
	topics: Topic[];
	requirements?: number[];

	constructor(partial: Partial<Unit>) {
		this._id = partial._id ?? '';
		this.title = partial.title ?? '';
		this.description = partial.description ?? '';
		this.order = partial.order ?? 0;
		this.topics = (partial.topics ?? []).map((t) => new Topic(t));
		this.requirements = partial.requirements ?? [];
	}
}
