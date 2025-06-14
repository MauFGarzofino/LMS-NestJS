import { CourseRepositoryInterface } from './course-repository';
import { QuizRepositoryInterface } from './quiz-repositoy';
import { SubtopicRepositoryInterface } from './subtopic-repository';
import { TopicRepositoryInterface } from './topic-repository';
import { UnitRepositoryInterface } from './unit-repository';

export const COURSES_REPOSITORY = 'CoursesRepository';

export interface CourseServiceInterface
	extends CourseRepositoryInterface,
		UnitRepositoryInterface,
		TopicRepositoryInterface,
		SubtopicRepositoryInterface,
		QuizRepositoryInterface {}
