import { BadRequestException, Inject } from '@nestjs/common';
import { Types } from 'mongoose';
import { Quiz } from 'src/modules/courses/domain/entities/quiz.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';

export class FindQuizByIdUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly quizRepo: CourseServiceInterface,
	) {}

	async execute(id: string): Promise<Quiz | null> {
		if (!Types.ObjectId.isValid(id)) {
			throw new BadRequestException('ID de quiz no válido.');
		}
		return this.quizRepo.findQuizById(id);
	}
}
