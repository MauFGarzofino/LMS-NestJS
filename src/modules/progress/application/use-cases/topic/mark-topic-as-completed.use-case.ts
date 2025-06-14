import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { TopicProgress } from 'src/modules/progress/domain/entities/topic-progress.entity';
import {
	PROGRESS_REPOSITORY,
	ProgressServiceInterface,
} from 'src/modules/progress/domain/interfaces/progress-service.interface';
import { MarkUnitAsCompletedUseCase } from '../unit/mark-unit-as-completed.use-case';
import { CompletionStrategyFactory } from '../../strategies/completion-strategy-factory';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import { CompletionType } from 'src/modules/courses/domain/enums/subtopic-type.enum';

@Injectable()
export class CompleteTopicUseCase {
	constructor(
		@Inject(PROGRESS_REPOSITORY)
		private readonly repo: ProgressServiceInterface,
		private readonly markUnitAsCompletedUseCase: MarkUnitAsCompletedUseCase,
		private readonly strategyFactory: CompletionStrategyFactory,
		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseServiceInterface,
	) {}

	async execute(
		userId: string,
		courseId: string,
		unitId: string,
		topicId: string,
		score?: number,
	): Promise<TopicProgress> {
		// Obtener curso y tipo de tópico
		const course = await this.courseRepo.findById(courseId);
		const unit = course.units?.find((u) => u._id?.toString() === unitId);
		if (!unit) throw new NotFoundException('Unidad no encontrada');

		const topic = unit.topics.find((t) => t._id?.toString() === topicId);
		if (!topic) throw new NotFoundException('Tópico no encontrado');

		// Obtener estrategia según tipo de completado
		// const strategy = this.strategyFactory.getStrategy(topic.completionType as CompletionType);
		const strategy = this.strategyFactory.getStrategy(CompletionType.QUIZ);
		// borrar el strategy actual

		// Ejecutar la estrategia
		const topicProgress = await strategy.validateAndComplete(userId, courseId, unitId, topicId, score);
		if (!topicProgress) {
			throw new NotFoundException('Topic progress could not be completed.');
		}

		// Verificar si la unidad fue completada
		const progress = await this.repo.findByUserAndCourse(userId, courseId);
		const unitProgress = progress?.units?.find((u) => u.unitId === unitId);
		const allCompleted = unitProgress?.topics.every((t) => t.completed);

		if (!progress) throw new NotFoundException('Progreso no encontrado.');

		if (allCompleted && !unitProgress?.completed) {
			await this.markUnitAsCompletedUseCase.execute(progress._id.toString(), unitId);
		}

		return topicProgress;
	}
}
