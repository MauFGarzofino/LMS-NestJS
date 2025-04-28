export class TopicProgress {
	topicId: string;
	completed: boolean;
	score?: number; // Solo si es tipo quiz
	completedAt?: Date;

	constructor(partial: Partial<TopicProgress>) {
		this.topicId = partial.topicId ?? '';
		this.completed = partial.completed ?? false;
		this.score = partial.score;
		this.completedAt = partial.completedAt;
	}
}
