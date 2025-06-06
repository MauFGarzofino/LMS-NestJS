import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import { CourseRepositoryInterface } from 'src/modules/courses/domain/interfaces/course-repository';
import { COURSES_REPOSITORY } from 'src/modules/courses/domain/interfaces/course-service.interface';

@Injectable()
export class UnassignTeacherFromCourseUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseRepositoryInterface,
	) {}

	async execute(courseId: string): Promise<Course> {
		if (!courseId) {
			throw new NotFoundException('ID del curso no proporcionado.');
		}

        // verufucar que el curso exista y que tenga un docente asignado

		return this.repo.unassignTeacher(courseId);
	}
}
