import { Inject } from "@nestjs/common";
import { Course } from "src/modules/courses/domain/entities/course.entity";
import { COURSES_REPOSITORY, CourseServiceInterface } from "src/modules/courses/domain/interfaces/course-service.interface";

export class FindManyByIdsUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
	) {}

	async execute(courseIds: string[]): Promise<Course[]> {
		return this.repo.findManyByIds(courseIds);
	}
}
