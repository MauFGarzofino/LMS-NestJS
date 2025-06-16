export class SubtopicProgress {
	subtopicId: string;
	completed: boolean;

	constructor(partial: Partial<SubtopicProgress>) {
		this.subtopicId = partial.subtopicId ?? '';
		this.completed = partial.completed ?? false;	
	}
}
