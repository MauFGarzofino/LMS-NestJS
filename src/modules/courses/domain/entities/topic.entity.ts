import { Subtopic } from './subtopic.entity';

export class Topic {
	id: string;
	title: string;
	slug: string;
	description?: string;
	order: number;
	subtopics: Subtopic[];

	constructor(partial: Partial<Topic>) {
		this.id = (partial as any)?.id?.toString?.() ?? (partial as any)?._id?.toString?.() ?? '';
		this.title = partial.title ?? '';
		this.slug = partial.slug ?? '';
		this.description = partial.description ?? '';
		this.order = partial.order ?? 0;
		this.subtopics = (partial.subtopics ?? []).map((s) => new Subtopic(s));
	}
}
