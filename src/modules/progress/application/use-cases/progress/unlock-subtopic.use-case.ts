import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { CourseRepositoryInterface } from 'src/modules/courses/domain/interfaces/course-repository';
import { COURSES_REPOSITORY } from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	ProgramRepositoryInterface,
	PROGRAMS_REPOSITORY,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { Progress } from 'src/modules/progress/domain/entities/progress.entity';
import { ProgressRepositoryInterface } from 'src/modules/progress/domain/interfaces/progress-repository';
import { PROGRESS_REPOSITORY } from 'src/modules/progress/domain/interfaces/progress-service.interface';
import { unlockTopicDto } from 'src/modules/progress/presentation/dtos/unlock-subtopic.dto';

@Injectable()
export class unlockTopicUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseRepositoryInterface,

		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressRepositoryInterface,

		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: ProgramRepositoryInterface,
	) {}

	async execute(userId: string, dto: unlockTopicDto): Promise<Progress> {
		const program = await this.programRepo.findByAcronym(dto.programAcronym);
		if (!program) {
			throw new NotFoundException(`Programa '${dto.programAcronym}' no encontrado`);
		}

		const course = await this.courseRepo.findBySlugAndProgramId(dto.courseSlug, program.id);

		if (!course) {
			throw new NotFoundException('Curso no encontrado');
		}

		// Paso 2: resolver los IDs navegando en la estructura embebida
		const unit = course.units?.find((u) => u.slug === dto.unitSlug);
		if (!unit) {
			throw new NotFoundException('Unidad no encontrada');
		}

		const topic = unit.topics.find((t) => t.slug === dto.topicSlug);
		if (!topic) {
			throw new NotFoundException('Tópico no encontrado');
		}

		// Paso 3: usar los IDs para desbloquear en el repositorio de progreso
		return await this.progressRepo.addUnlockedTopic(userId, course.id, unit.id, topic.id);
	}
}
