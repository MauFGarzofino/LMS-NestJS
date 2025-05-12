import { Inject, Injectable, BadRequestException } from '@nestjs/common';
import { Types } from 'mongoose';
import { Quiz } from 'src/modules/courses/domain/entities/quiz.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import { UpdateQuizDto } from 'src/modules/courses/presentation/dtos/quiz/update-quiz.dto';

@Injectable()
export class UpdateQuizUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly quizRepo: CourseServiceInterface,
	) {}
	async execute(id: string, dto: UpdateQuizDto): Promise<Quiz | null> {
		if (!Types.ObjectId.isValid(id)) {
			throw new BadRequestException('ID de quiz no válido.');
		}

		const mapped: Partial<Quiz> = {
			title: dto.title,
			questions: dto.questions?.map((q) => ({
				questionText: q.questionText ?? '',
				options: (q.options ?? []).map((opt) => ({
					text: opt.text ?? '',
					isCorrect: opt.isCorrect ?? false,
				})),
			})),
		};

		return this.quizRepo.updateQuiz(id, mapped);
	}
}
