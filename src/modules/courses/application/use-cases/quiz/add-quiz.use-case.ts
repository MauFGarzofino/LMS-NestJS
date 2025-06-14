import { BadRequestException, Inject, NotFoundException } from '@nestjs/common';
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

	// async execute(courseId: string, unitId: string, topicId: string, quiz: Quiz): Promise<Quiz> {
	// 	// Verificar si el tópico es de tipo "quiz"
	// 	const course = await this.quizRepo.findById(courseId);
	// 	if (!course) throw new NotFoundException('Curso no encontrado.');

	// 	const unit = course.units?.find((u) => u._id === unitId || u._id?.toString() === unitId);
	// 	if (!unit) throw new NotFoundException('Unidad no encontrada.');

	// 	const topic = unit.topics.find((t) => t._id === topicId || t._id?.toString() === topicId);
	// 	if (!topic) throw new NotFoundException('Tópico no encontrado.');

	// 	if (topic.type !== 'quiz') {
	// 		throw new BadRequestException('Solo se puede asignar un quiz a un tópico de tipo "quiz".');
	// 	}
	// 	// Crear el documento Quiz
	// 	const createdQuiz = await this.quizRepo.createQuiz(quiz);

	// 	// Asignar el quiz al tópico embebido
	// 	await this.quizRepo.updateTopic(courseId, unitId, topicId, {
	// 		quizId: createdQuiz._id,
	// 	});

	// 	return createdQuiz;
	// }
}
