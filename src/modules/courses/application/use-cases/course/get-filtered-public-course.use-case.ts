import { Inject, Injectable } from '@nestjs/common';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
	FindPublicCoursesFilter,
} from 'src/modules/courses/domain/interfaces/course-repository';

type PublicCourseInfo = {
	name: string;
	description?: string;
	image?: string;
	teacherName: string;
};

interface PaginationResult<T> {
	results: T[];
	totalCount: number;
  }  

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
