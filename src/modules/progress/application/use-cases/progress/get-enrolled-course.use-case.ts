import { Injectable, Inject } from '@nestjs/common';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import { ProgressRepositoryInterface } from 'src/modules/progress/domain/interfaces/progress-repository';
import { PROGRESS_REPOSITORY } from 'src/modules/progress/domain/interfaces/progress-service.interface';
import { EnrolledCourseProgress } from 'src/utils/types/enrolled-courses-progress';

@Injectable()
export class GetStudentEnrolledCoursesUseCase {
	constructor(
		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressRepositoryInterface,

		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseServiceInterface,
	) {}

	async execute(
		userId: string,
		majorId?: string,
	): Promise<EnrolledCourseProgress[]> {
		// Obtener progresos del estudiante
		const progresses = await this.progressRepo.findByUser(userId, majorId);
		if (!progresses.length) return [];

		// Crear un array con los IDs de los cursos
		const courseIds = progresses.map((p) => p.courseId);
		// Obtener la información "pública" de los cursos
		const courses = await this.courseRepo.findManyByIds(courseIds);

		// Combinar la información de los cursos con los progresos
		return progresses
			.map((progress) => {
				const course = courses.find((c) => c.id === progress.courseId);
				if (!course) return null;

				return new EnrolledCourseProgress({
					courseId: course.id,
					majorId: progress.majorId,
					name: course.name,
					description: course.description,
					image: course.image,
					teacherName: course.teacherName,
					overallProgress: progress.overallProgress,
					state:
						progress.overallProgress === 100 ? 'Finalizado' : 'En progreso',
				});
			})
			.filter((course): course is EnrolledCourseProgress => course !== null);
	}
}
