import { Inject, Injectable, BadRequestException } from '@nestjs/common';
import { Types } from 'mongoose';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import { PublicQuiz } from 'src/modules/courses/domain/entities/quiz.entity';

@Injectable()
export class FindPublicQuizByIdUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly quizRepo: CourseServiceInterface,
	) {}

	async execute(id: string): Promise<PublicQuiz | null> {
		if (!Types.ObjectId.isValid(id)) {
			throw new BadRequestException('ID de quiz no válido.');
		}

		return this.quizRepo.findPublicById(id);
	}
}
