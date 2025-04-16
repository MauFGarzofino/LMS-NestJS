import { InjectModel } from '@nestjs/mongoose';
import { TopicProgress } from '../../domain/entities/topic-progress.entity';
import { TopicProgressRepositoryInterface } from '../../domain/interfaces/topic-progress-repository';
import { Progress, ProgressModel } from '../schemas/progress.schema';
import { NotFoundException } from '@nestjs/common';
import { Types } from 'mongoose';

export class MongoTopicProgressRepository
	implements TopicProgressRepositoryInterface
{
	constructor(
		@InjectModel(Progress.name)
		private readonly progressModel: ProgressModel,
	) {}

	async markTopicCompleted(
		progressId: string,
		unitId: string,
		topicId: string,
		score?: number,
	): Promise<TopicProgress | null> {
		// Obtener documento completo
		const progress = await this.progressModel.findById(progressId).lean();
		if (!progress) throw new NotFoundException('Progreso no encontrado');

		// Buscar unidad en el documento progress
		const unit = progress.units.find((u) => u.unitId === unitId);
		if (!unit) throw new NotFoundException('Unidad no encontrada a ');

		// Buscar tópico dentro de la unidad
		const topicIndex = unit.topics.findIndex((t) => t.topicId === topicId);
		if (topicIndex === -1) throw new NotFoundException('Tópico no encontrado');

		// Actualizar con índice $
		const updateResult = await this.progressModel.updateOne(
			{
				_id: new Types.ObjectId(progressId),
				'units.unitId': unitId,
			},
			{
				$set: {
					[`units.$.topics.${topicIndex}.completed`]: true,
					[`units.$.topics.${topicIndex}.score`]: score,
					[`units.$.topics.${topicIndex}.completedAt`]: new Date(),
				},
			},
		);

		if (updateResult.modifiedCount === 0)
			throw new Error('No se pudo actualizar el tópico');

		// Creamos y retornamos el objeto TopicProgress
		return new TopicProgress({
			topicId,
			completed: true,
			score,
			completedAt: new Date(),
		});
	}
}
