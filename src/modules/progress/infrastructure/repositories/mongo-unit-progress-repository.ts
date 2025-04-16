import { Injectable, NotFoundException } from '@nestjs/common';
import { UnitProgressRepositoryInterface } from '../../domain/interfaces/unit-progress-repository';
import { UnitProgress } from '../../domain/entities/unit-progress.entity';
import { InjectModel } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { Progress, ProgressModel } from '../schemas/progress.schema';
import { mapToDomainUnitProgress } from '../mappers/unit-progress.mapper';

@Injectable()
export class MongoUnitProgressRepository
	implements UnitProgressRepositoryInterface
{
	constructor(
		@InjectModel(Progress.name)
		private readonly progressModel: ProgressModel,
	) {}

	// $ operador posicional, indica la primera coicidencia en el array
	async markUnitCompleted(
		progressId: string,
		unitId: string,
	): Promise<UnitProgress | null> {
		// Buscamos el documento progreso
		const updated = await this.progressModel
			.findOneAndUpdate(
				// filtra con unitId
				{
					_id: new Types.ObjectId(progressId),
					'units.unitId': unitId,
				},
				{
					// Con la posición $ del array. modifica el campo completed
					$set: {
						'units.$.completed': true,
					},
				},
				{ new: true }, // retorna el documento actualizado
			)
			.lean();

		if (!updated)
			throw new NotFoundException('Unidad no encontrada en el progreso');

		const unit = updated.units.find((u) => u.unitId === unitId);
		if (!unit) throw new NotFoundException('Unidad no encontrada');

		return unit ? mapToDomainUnitProgress(unit) : null;
	}
}
