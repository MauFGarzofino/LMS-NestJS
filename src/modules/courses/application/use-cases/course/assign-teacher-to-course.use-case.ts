import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import { CourseRepositoryInterface } from 'src/modules/courses/domain/interfaces/course-repository';
import { COURSES_REPOSITORY } from 'src/modules/courses/domain/interfaces/course-service.interface';

@Injectable()
export class AssignTeacherToCourseUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseRepositoryInterface,
	) {}

	async execute(courseId: string, teacherId: string): Promise<Course> {
		if (!courseId || !teacherId) {
			throw new NotFoundException('ID del curso o del docente no proporcionado.');
		}

        // Validar que el curso y el docente existan
        
		return this.repo.assignTeacher(courseId, teacherId);
	}
}
