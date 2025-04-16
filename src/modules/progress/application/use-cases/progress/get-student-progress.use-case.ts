import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Progress } from '../../../domain/entities/progress.entity';
import {
	PROGRESS_REPOSITORY,
	ProgressServiceInterface,
} from '../../../domain/interfaces/progress-service.interface';

@Injectable()
export class GetStudentProgressInCourseUseCase {
	constructor(
		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressServiceInterface,
	) {}

	async execute(userId: string, courseId: string): Promise<Progress> {
		const progress = await this.progressRepo.findByUserAndCourse(
			userId,
			courseId,
		);

		if (!progress)
			throw new NotFoundException('Progreso no encontrado para este curso');

		return progress;
	}
}
