import { Inject, Injectable } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';

@Injectable()
export class FindCoursesByMajorUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
	) {}

	async execute(majorId: string): Promise<Course[]> {
		return this.repo.findByMajor(majorId);
	}
}
