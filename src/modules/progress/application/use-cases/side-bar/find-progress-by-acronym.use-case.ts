import { Inject, Injectable } from '@nestjs/common';
import {
	PROGRESS_REPOSITORY,
	ProgressRepositoryInterface,
} from 'src/modules/progress/domain/interfaces/progress-repository';
import { SidebarCourseDto } from 'src/modules/progress/presentation/dtos/side-bar/side-bar-courses.dto';

@Injectable()
export class FindSidebarCoursesByProgramUseCase {
	constructor(
		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepository: ProgressRepositoryInterface,
	) {}

	async execute(userId: string, programAcronym: string): Promise<SidebarCourseDto[]> {
		return this.progressRepository.findSidebarProgressByProgramAcronym(userId, programAcronym);
	}
}
