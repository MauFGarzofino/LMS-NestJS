import { Topic } from '../entities/topic.entity';

export interface TopicRepositoryInterface {
	addTopic(courseId: string, unitId: string, topic: Topic): Promise<Topic>;

	updateTopic(courseId: string, unitId: string, topicId: string, topic: Partial<Topic>): Promise<Topic>;

	removeTopic(courseId: string, unitId: string, topicId: string): Promise<void>;

	getTopics(courseId: string, unitId: string): Promise<Topic[]>;
}
