import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import { FindPublicCoursesFilterDto } from 'src/modules/courses/presentation/dtos/course/find-public-courses-filter.dto';
import { PROGRAMS_REPOSITORY, IProgramsRepository } from 'src/modules/program/domain/program-repository';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { PublicCourseInfo } from 'src/utils/types/public-course-info.type';

@Injectable()
export class GetFilteredPublicCourseUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseServiceInterface,

		@Inject(PROGRAMS_REPOSITORY) private readonly programRepo: IProgramsRepository,
	) {}

	async execute(filters: FindPublicCoursesFilterDto): Promise<PaginationResult<PublicCourseInfo>> {
		let programId: string | undefined = undefined;

		if (filters) {
			const program = await this.programRepo.findByAcronym(filters.programAcronym);
			if (!program) throw new NotFoundException('Programa no encontrado');
			programId = program.id;
		}

		const queryFilters = {
			programId,
			name: filters.name,
			teacherId: filters.teacherId,
			page: filters.page,
			limit: filters.limit,
		};

		return await this.courseRepo.findPublicCoursesFiltered(queryFilters);
	}
}
