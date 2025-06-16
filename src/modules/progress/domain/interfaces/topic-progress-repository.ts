import { TopicProgress } from '../entities/topic-progress.entity';

export interface TopicProgressRepositoryInterface {
	markTopicCompleted(progressId: string, unitId: string, topicId: string, score?: number): Promise<TopicProgress>;
}
