export class SubtopicProgress {
	subtopicId: string;
	completed: boolean;
	unlocked: boolean;

	constructor(partial: Partial<SubtopicProgress>) {
		this.subtopicId = partial.subtopicId ?? '';
		this.completed = partial.completed ?? false;
		this.unlocked = partial.unlocked ?? false;
	}
}
