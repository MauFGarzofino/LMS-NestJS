import { ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CourseRepositoryInterface } from 'src/modules/courses/domain/interfaces/course-repository';
import { COURSES_REPOSITORY } from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { CompletionStrategyFactory } from '../../strategies/completion-strategy-factory';
import { CompleteSubtopicDto } from '../../../presentation/dtos/complete-subtopic.dto';
import { Progress } from 'src/modules/progress/domain/entities/progress.entity';
import {
	PROGRESS_REPOSITORY,
	ProgressRepositoryInterface,
} from 'src/modules/progress/domain/interfaces/progress-repository';

@Injectable()
export class CompleteSubtopicUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseRepositoryInterface,

		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: ProgramRepositoryInterface,

		private readonly strategyFactory: CompletionStrategyFactory,

		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressRepositoryInterface,
	) {}

	async execute(dto: CompleteSubtopicDto): Promise<Progress> {
		const {
			userId,
			programAcronym,
			courseSlug,
			unitSlug,
			topicSlug,
			subtopicSlug,
			payload, // payload opcional para estrategias que lo requieran
		} = dto;

		// Buscar programa
		const program = await this.programRepo.findByAcronym(programAcronym);
		if (!program) throw new NotFoundException('Programa académico no encontrado');

		// Buscar curso
		const course = await this.courseRepo.findBySlugAndProgramId(courseSlug, program.id);
		if (!course) throw new NotFoundException('Curso no encontrado');

		// Buscar unidad
		const unit = course.units?.find((u) => u.slug === unitSlug);
		if (!unit) throw new NotFoundException('Unidad no encontrada');

		// Buscar tópico
		const topic = unit.topics.find((t) => t.slug === topicSlug);
		if (!topic) throw new NotFoundException('Tópico no encontrado');

		// Buscar subtópico
		const subtopic = topic.subtopics.find((s) => s.slug === subtopicSlug);
		if (!subtopic) throw new NotFoundException('Subtópico no encontrado');

		// Obtener progreso
		const progress = await this.progressRepo.getProgressByUserAndCourse(userId, course.id);
		if (!progress) throw new ForbiddenException('No tienes progreso en este curso');

		// Buscar progreso de unidad
		const unitProgress = progress.units.find((u) => u.unitId === unit.id);
		if (!unitProgress) {
			throw new ForbiddenException('Unidad no desbloqueada');
		}

		// Buscar progreso de tópico
		const topicProgress = unitProgress.topics.find((t) => t.topicId === topic.id);
		if (!topicProgress) {
			throw new ForbiddenException('Tópico no desbloqueado');
		}

		const subtopicProgress = topicProgress.subtopics?.find((s) => s.subtopicId === subtopic.id);
		if (!subtopicProgress || !subtopicProgress.unlocked) {
			throw new ForbiddenException('Subtópico no desbloqueado');
		}

		// Ejecutar la estrategia de completado correspondiente
		const updatedProgress = await this.strategyFactory.getStrategy(subtopic.completionType).validateAndComplete({
			userId,
			courseId: course.id,
			unitId: unit.id,
			topicId: topic.id,
			subtopic,
			payload, // opcional
		});

		// Retornar progreso actualizado
		return updatedProgress;
	}
}
