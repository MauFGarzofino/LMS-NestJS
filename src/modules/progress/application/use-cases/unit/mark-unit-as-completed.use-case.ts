import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { UnitProgress } from 'src/modules/progress/domain/entities/unit-progress.entity';
import {
	PROGRESS_REPOSITORY,
	ProgressServiceInterface,
} from 'src/modules/progress/domain/interfaces/progress-service.interface';

@Injectable()
export class MarkUnitAsCompletedUseCase {
	constructor(
		@Inject(PROGRESS_REPOSITORY)
		private readonly repo: ProgressServiceInterface,
	) {}

	async execute(progressId: string, unitId: string): Promise<UnitProgress> {
		// Marcar unidad como completada
		const updatedUnit = await this.repo.markUnitCompleted(progressId, unitId);
		if (!updatedUnit) throw new NotFoundException('Unidad no encontrada');

		// Obtener el progreso completo actualizado
		const fullProgress = await this.repo.findById(progressId);
		if (!fullProgress) throw new NotFoundException('Progreso no encontrado');

		// Recalcular progreso general del curso
		const totalUnits = fullProgress.units.length;
		const completedUnits = fullProgress.units.filter((u) => u.completed).length;
		fullProgress.overallProgress = Math.round(
			(completedUnits / totalUnits) * 100,
		);

		// Guardar progreso
		await this.repo.updateProgress(fullProgress);

		return updatedUnit;
	}
}
