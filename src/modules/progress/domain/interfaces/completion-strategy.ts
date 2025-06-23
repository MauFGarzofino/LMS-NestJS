import { Subtopic } from 'src/modules/courses/domain/entities/subtopic.entity';
import { Progress } from '../entities/progress.entity';

export interface CompletionStrategy {
	validateAndComplete(params: {
		userId: string;
		courseId: string;
		unitId: string;
		topicId: string;
		subtopic: Subtopic;
		payload?: any; // Para casos como quizzes que requieren datos extra
	}): Promise<Progress>;
}
