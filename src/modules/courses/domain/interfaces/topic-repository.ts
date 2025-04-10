import { Course } from '../entities/course.entity';
import { Topic } from '../entities/topic.entity';

export interface TopicRepositoryInterface {
	addTopic(courseId: string, unitId: string, topic: Topic): Promise<Course>;

	updateTopic(
		courseId: string,
		unitId: string,
		topicId: string,
		topic: Partial<Topic>,
	): Promise<Course>;

	removeTopic(
		courseId: string,
		unitId: string,
		topicId: string,
	): Promise<Course>;
}
