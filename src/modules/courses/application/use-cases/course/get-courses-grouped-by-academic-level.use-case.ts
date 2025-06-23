import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CourseRepositoryInterface } from 'src/modules/courses/domain/interfaces/course-repository';
import { COURSES_REPOSITORY } from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { LiteCourseInfo } from 'src/modules/courses/domain/value-objects/lite-course-info';
import {
	PROGRESS_REPOSITORY,
	ProgressRepositoryInterface,
} from 'src/modules/progress/domain/interfaces/progress-repository';

@Injectable()
export class GetCoursesGroupedByAcademicLevelUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseRepositoryInterface,

		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: ProgramRepositoryInterface,

		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressRepositoryInterface,
	) {}

	async execute(
		programAcronym: string,
		studentId: string,
	): Promise<{
		studyModality: string;
		data: {
			academicLevel: number;
			courses: LiteCourseInfo[];
		}[];
	}> {
		const program = await this.programRepo.findByAcronym(programAcronym.trim().toLowerCase());
		if (!program || !program.isActive) {
			throw new NotFoundException('Programa académico no encontrado o inactivo.');
		}

		const groupedCourses = await this.courseRepo.findGroupedByAcademicLevel(program.id);
		// Extraer todos los ids y asociarlos a sus respectivos objetos
		const courseIdMap = new Map<string, LiteCourseInfo>();

		for (const group of groupedCourses.data) {
			for (const course of group.courses) {
				const courseId = (course as any).id;
				if (courseId) {
					courseIdMap.set(courseId, course);
				}
			}
		}

		// Obtener todos los progresos en una sola consulta
		const progressMap = await this.progressRepo.getProgressByUserAndCourseIds(
			studentId,
			Array.from(courseIdMap.keys()),
		);

		// Inyectar progreso y eliminar campo id
		for (const [courseId, course] of courseIdMap.entries()) {
			course.progress = progressMap[courseId] ?? 0;
			delete (course as any).id;
		}

		return {
			studyModality: groupedCourses.studyModality,
			data: groupedCourses.data,
		};
	}
}
