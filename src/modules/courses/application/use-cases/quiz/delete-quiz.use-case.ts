import { Inject, Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { Types } from 'mongoose';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';

@Injectable()
export class DeleteQuizUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly quizRepo: CourseServiceInterface,
	) {}

	async execute(id: string, courseId: string, unitId: string, topicId: string): Promise<void> {
		if (!Types.ObjectId.isValid(id)) {
			throw new BadRequestException('ID de quiz no válido.');
		}

		// Eliminar el quiz
		const deleted = await this.quizRepo.deleteQuiz(id);
		if (!deleted) {
			throw new NotFoundException('No se encontró el quiz');
		}

		// Limpiar la referencia en el tópico
		await this.quizRepo.updateTopic(courseId, unitId, topicId, {
			//quizId: undefined,
		});
	}
}
