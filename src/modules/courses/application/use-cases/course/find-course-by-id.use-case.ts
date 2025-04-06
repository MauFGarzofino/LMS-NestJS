import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-repository';

@Injectable()
export class FindCourseByIdUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
	) {}

	async execute(id: string): Promise<Course> {
		const courses = await this.repo.findById(id);

		if (courses.isActive === false) {
			throw new NotFoundException('Course not found or deactivated.');
		}

		return courses;
	}
}
