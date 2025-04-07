import { Inject, Injectable } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-repository';

@Injectable()
export class UpdateCourseUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
	) {}

	async execute(id: string, changes: Partial<Course>): Promise<Course> {
		// Falta recibir un dto y transformarlo a entidad
		return this.repo.update(id, changes);
	}
}
