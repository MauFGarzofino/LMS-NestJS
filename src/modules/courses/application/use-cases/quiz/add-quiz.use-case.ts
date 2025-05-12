import { Inject } from '@nestjs/common';
import { Quiz } from 'src/modules/courses/domain/entities/quiz.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';

export class AddQuizUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly quizRepo: CourseServiceInterface,
	) {}

	async execute(courseId: string, unitId: string, topicId: string, quiz: Quiz): Promise<Quiz> {
		// Crear el documento Quiz
		const createdQuiz = await this.quizRepo.createQuiz(quiz);

		// Asignar el quiz al tópico embebido
		await this.quizRepo.updateTopic(courseId, unitId, topicId, {
			quizId: createdQuiz._id,
		});

		return createdQuiz;
	}
}
