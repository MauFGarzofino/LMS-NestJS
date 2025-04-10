import { Inject, Injectable } from '@nestjs/common';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import { FindPublicCoursesFilter } from 'src/utils/types/filters/find-public-courses-filter.type';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { PublicCourseInfo } from 'src/utils/types/public-course-info.type';

@Injectable()
export class GetFilteredPublicCourseUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
	) {}

	async execute(
		filters: FindPublicCoursesFilter,
	): Promise<PaginationResult<PublicCourseInfo>> {
		return this.repo.findPublicCoursesFiltered(filters);
	}
}
