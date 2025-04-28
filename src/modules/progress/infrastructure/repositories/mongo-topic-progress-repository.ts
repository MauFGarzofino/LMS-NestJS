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
		try {
			// Actualización del documento de progreso
			const updateResult = await this.progressModel.updateOne(
				{
					_id: new Types.ObjectId(progressId),
					'units.unitId': unitId, // Filtro por unitId
					'units.topics.topicId': topicId, // Filtra por el topicId también
				},
				{
					$set: {
						'units.$.topics.$[topic].completed': true,
						'units.$.topics.$[topic].score': score,
						'units.$.topics.$[topic].completedAt': new Date(),
					},
				},
				{
					new: true,
					arrayFilters: [{ 'topic.topicId': topicId }], // Filtra en el array de tópicos
				},
			);

			// Verifica si se hizo alguna modificación
			if (updateResult.modifiedCount === 0) {
				throw new NotFoundException(
					'Tópico no encontrado o no se pudo actualizar',
				);
			}

			// Si se actualizó correctamente, retorna el objeto actualizado
			return new TopicProgress({
				topicId,
				completed: true,
				score,
				completedAt: new Date(),
			});
		} catch (error) {
			throw new Error('Error al marcar el tópico como completado');
		}
	}
}
