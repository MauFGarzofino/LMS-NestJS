import { Inject, Injectable } from '@nestjs/common';
import { Progress } from '../../../domain/entities/progress.entity';
import { PROGRESS_REPOSITORY, ProgressServiceInterface } from '../../../domain/interfaces/progress-service.interface';

@Injectable()
export class GetAllStudentsInCourseProgressUseCase {
	constructor(
		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressServiceInterface,
	) {}

	async execute(courseId: string): Promise<Progress[]> {
		return this.progressRepo.findAllByCourse(courseId);
	}
}
