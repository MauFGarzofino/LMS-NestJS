import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';

@Injectable()
export class SoftDeleteCourseUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
	) {}

	async execute(id: string): Promise<Course> {
		const course = await this.repo.findById(id);

		if (!course.isActive) {
			throw new BadRequestException('El curso ya está desactivado.');
		}

		return this.repo.softDelete(id);
	}
}
