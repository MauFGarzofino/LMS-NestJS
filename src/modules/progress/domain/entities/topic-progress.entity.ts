import { SubtopicProgress } from './subtopic-progress.entity';

export class TopicProgress {
	topicId: string;
	topicSlug?: string;
	completed: boolean;
	progress?: number;
	unlocked?: boolean;
	subtopics?: SubtopicProgress[];

	constructor(partial: Partial<TopicProgress>) {
		this.topicId = partial.topicId ?? '';
		this.topicSlug = partial.topicSlug ?? '';
		this.completed = partial.completed ?? false;
		this.unlocked = partial.unlocked ?? false;
		this.progress = partial.progress ?? 0;
		this.subtopics = (partial.subtopics ?? []).map((t) => new SubtopicProgress(t));
	}
}
