import { Topic } from './topic.entity';

export class Unit {
	id: string;

	slug: string;
	title: string;
	description?: string;
	order: number;
	topics: Topic[];

	constructor(partial: Partial<Unit>) {
		this.id = (partial as any).id?.toString?.() ?? (partial as any)._id?.toString?.() ?? '';
		this.slug = partial.slug ?? '';
		this.title = partial.title ?? '';
		this.description = partial.description ?? '';
		this.order = partial.order ?? 0;
		this.topics = (partial.topics ?? []).map((t) => new Topic(t));
	}
}
