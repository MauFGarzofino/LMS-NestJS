import { TopicProgress } from './topic-progress.entity';

export class UnitProgress {
	unitId: string;
	unitSlug?: string;
	completed: boolean;
	unlocked?: boolean;
	topics: TopicProgress[];

	constructor(partial: Partial<UnitProgress>) {
		this.unitId = partial.unitId ?? '';
		this.unitSlug = partial.unitSlug ?? '';
		this.completed = partial.completed ?? false;
		this.unlocked = partial.unlocked ?? false;
		this.topics = (partial.topics ?? []).map((t) => new TopicProgress(t));
	}
}
