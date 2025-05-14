import { TopicProgress } from '../entities/topic-progress.entity';

export interface CompletionStrategy {
	validateAndComplete(
		userId: string,
		courseId: string,
		unitId: string,
		topicId: string,
		score?: number,
	): Promise<TopicProgress | null>;
}
