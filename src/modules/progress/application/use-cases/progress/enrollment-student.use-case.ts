import { Inject, Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { COURSES_REPOSITORY } from 'src/modules/courses/domain/interfaces/course-service.interface';
import { CourseServiceInterface } from 'src/modules/courses/domain/interfaces/course-service.interface';
import { EnrollmentCode } from 'src/modules/courses/domain/entities/enrollment-code.entity';
import { Progress } from '../../../domain/entities/progress.entity';
import {
	PROGRESS_REPOSITORY,
	ProgressRepositoryInterface,
} from 'src/modules/progress/domain/interfaces/progress-repository';

@Injectable()
export class EnrollStudentUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseServiceInterface,

		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressRepositoryInterface,
	) {}

	async execute(userId: string, enrollmentCode: string): Promise<Progress> {
		// Verificar código de inscripción
		const codeEntity: EnrollmentCode | null = await this.courseRepo.findEnrollmentCodeByCode(
			enrollmentCode.toUpperCase(),
		);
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

		if (!course.units || course.units.length === 0) {
			throw new ConflictException('El curso no tiene unidades para iniciar el progreso');
		}

		const firstUnit = course.units[0];
		if (!firstUnit.topics || firstUnit.topics.length === 0) {
			throw new ConflictException('La primera unidad no tiene tópicos disponibles');
		}

		const firstTopic = firstUnit.topics[0];
		if (!firstTopic.subtopics || firstTopic.subtopics.length === 0) {
			throw new ConflictException('El primer tópico no tiene subtópicos disponibles');
		}

		const progress = new Progress({
			userId,
			courseId: course.id,
			courseSlug: course.slug,
			programId: course.programId,
			enrollmentDate: new Date(),
			accessState: 'Activo',
			state: 'En progreso',
			overallProgress: 0,
			units: course.units.map((unit, unitIndex) => ({
				unitId: unit.id,
				unitSlug: unit.slug,
				completed: false,
				unlocked: unitIndex === 0,
				topics: unit.topics.map((topic, topicIndex) => ({
					topicId: topic.id,
					topicSlug: topic.slug,
					completed: false,
					progress: 0,
					unlocked: unitIndex === 0 && topicIndex === 0,
					subtopics: topic.subtopics.map((subtopic) => ({
						subtopicId: subtopic.id,
						subtopicSlug: subtopic.slug,
						completed: false,
						unlocked: unitIndex === 0 && topicIndex === 0,
					})),
				})),
			})),
		});

		return await this.progressRepo.createProgress(progress);
	}
}
