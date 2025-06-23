export class SubtopicProgress {
	subtopicId: string;
	subtopicSlug?: string;
	completed: boolean;
	unlocked?: boolean;

	constructor(partial: Partial<SubtopicProgress>) {
		this.subtopicId = partial.subtopicId ?? '';
		this.subtopicSlug = partial.subtopicSlug ?? '';
		this.completed = partial.completed ?? false;
		this.unlocked = partial.unlocked ?? false;
	}
}
