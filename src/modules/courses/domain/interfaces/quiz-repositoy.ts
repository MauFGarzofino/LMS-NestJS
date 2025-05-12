import { PublicQuiz, Quiz } from '../entities/quiz.entity';

export interface QuizRepositoryInterface {
	createQuiz(quiz: Quiz): Promise<Quiz>;

	findQuizById(id: string): Promise<Quiz | null>;

	findPublicById(id: string): Promise<PublicQuiz | null>; // sin respuestas correctas

	updateQuiz(id: string, quiz: Partial<Quiz>): Promise<Quiz | null>;

	deleteQuiz(id: string): Promise<boolean>;
}
