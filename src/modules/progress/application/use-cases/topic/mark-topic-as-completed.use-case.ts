import {
	ConflictException,
	Inject,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { TopicProgress } from 'src/modules/progress/domain/entities/topic-progress.entity';
import {
	PROGRESS_REPOSITORY,
	ProgressServiceInterface,
} from 'src/modules/progress/domain/interfaces/progress-service.interface';
import { MarkUnitAsCompletedUseCase } from '../unit/mark-unit-as-completed.use-case';

@Injectable()
export class CompleteTopicUseCase {
	constructor(
		@Inject(PROGRESS_REPOSITORY)
		private readonly repo: ProgressServiceInterface,
		private readonly markUnitAsCompletedUseCase: MarkUnitAsCompletedUseCase,
	) {}

	async execute(
		userId: string,
		courseId: string,
		unitId: string,
		topicId: string,
		score?: number,
	): Promise<TopicProgress> {
		// Obtener el progreso del usuario en el curso
		const progress = await this.repo.findByUserAndCourse(userId, courseId);
		if (!progress)
			throw new NotFoundException('No estás inscrito en este curso');

		// Marcar tópico como completado
		const topic = await this.repo.markTopicCompleted(
			progress._id.toString(),
			unitId,
			topicId,
			score,
		);

		if (!topic) throw new Error('Tópico no encontrado');

		// Obtener la unidad
		const unit = progress.units.find((u) => u.unitId === unitId);

		if (!unit) throw new Error('Unidad no encontrada');

		// Verificar si todos los tópicos están completos
		const allCompleted = unit.topics.every((t) =>
			t.topicId === topicId ? true : t.completed,
		);

		// Marcar unidad como completada si todos los tópicos fueron completados
		if (allCompleted && !unit.completed) {
			await this.markUnitAsCompletedUseCase.execute(
				progress._id.toString(),
				unitId,
			);
		}

		return topic;
	}
}
