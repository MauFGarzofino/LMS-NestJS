import { Inject, Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { COURSES_REPOSITORY } from 'src/modules/courses/domain/interfaces/course-service.interface';
import { CourseServiceInterface } from 'src/modules/courses/domain/interfaces/course-service.interface';
import { EnrollmentCode } from 'src/modules/courses/domain/entities/enrollment-code.entity';
import { Progress } from '../../../domain/entities/progress.entity';
import { PROGRESS_REPOSITORY, ProgressServiceInterface } from '../../../domain/interfaces/progress-service.interface';

@Injectable()
export class EnrollStudentUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseServiceInterface,

		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressServiceInterface,
	) {}

	async execute(userId: string, enrollmentCode: string): Promise<Progress> {
		// Verificar código de inscripción
		const codeEntity: EnrollmentCode | null = await this.courseRepo.findEnrollmentCodeByCode(
			enrollmentCode.toUpperCase(),
		);

		console.log('Código de inscripción:', codeEntity);

		// Verificación de que el código de inscripción existe
		if (!codeEntity) throw new NotFoundException('Código de inscripción no válido');

		// Verificar si el código de inscripción está activo
		if (codeEntity.isActive === false) throw new NotFoundException('El curso ya no acepta inscripciones');

		// Verificar si el curso está asociado al código de inscripción
		const course = await this.courseRepo.findById(codeEntity.courseId);

		if (!course) throw new NotFoundException('Curso no encontrado');

		// Verificar si ya está inscrito
		const existingProgress = await this.progressRepo.existsByUserAndCourse(userId, codeEntity.courseId);
		if (existingProgress === true) throw new ConflictException('Ya estás inscrito en este curso');

		// Mapeamos unidades y tópicos del curso
		const unitProgressList = course.units?.map((unit) => ({
			unitId: unit._id?.toString() ?? '',
			completed: false,
			topics: (unit.topics ?? []).map((topic) => ({
				topicId: topic._id?.toString() ?? '',
				completed: false,
				score: undefined,
				completedAt: undefined,
			})),
		}));

		// Creamos el objeto progreso del estudiante
		const progress = new Progress({
			userId,
			courseId: codeEntity.courseId,
			programId: course.programId,
			enrollmentDate: new Date(),
			overallProgress: 0,
			units: unitProgressList,
		});

		return await this.progressRepo.createProgress(progress);
	}
}
