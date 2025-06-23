import { Subtopic } from '../entities/subtopic.entity';

export interface SubtopicRepositoryInterface {
	addSubtopic(courseId: string, unitId: string, topicId: string, subtopic: Subtopic): Promise<Subtopic>;

	updateSubtopic(
		courseId: string,
		unitId: string,
		topicId: string,
		subtopicIndex: number,
		subtopic: Partial<Subtopic>,
	): Promise<Subtopic>;

	removeSubtopic(courseId: string, unitId: string, topicId: string, subtopicIndex: number): Promise<Subtopic>;

	getSubtopics(courseId: string, unitId: string, topicId: string): Promise<Subtopic[]>;
}
