import { Inject } from '@nestjs/common';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import { LiteCourseInfo } from 'src/modules/courses/domain/value-objects/lite-course-info';

export class FindManyByIdsUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
	) {}

	async execute(courseIds: string[]): Promise<LiteCourseInfo[]> {
		return this.repo.findManyByIds(courseIds);
	}
}
