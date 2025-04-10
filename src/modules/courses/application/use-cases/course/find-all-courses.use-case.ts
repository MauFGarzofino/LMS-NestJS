import { Inject, Injectable } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';

@Injectable()
export class FindAllCoursesUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
	) {}

	async execute(params: { page: number; limit: number }): Promise<{
		results: Course[];
		totalCount: number;
	}> {
		return this.repo.findAll(params);
	}
}
