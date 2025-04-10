import { Injectable, NotFoundException } from '@nestjs/common';
import { Course } from '../../domain/entities/course.entity';
import { Topic } from '../../domain/entities/topic.entity';
import { TopicRepositoryInterface } from '../../domain/interfaces/topic-repository';
import { InjectModel } from '@nestjs/mongoose';
import { mapToDomainCourse } from '../mappers/course.mapper';
import { CourseModel } from '../schemas/course.schema';

@Injectable()
export class MongoTopicRepository implements TopicRepositoryInterface {
	constructor(
		@InjectModel(Course.name)
		private readonly courseModel: CourseModel,
	) {}

	async addTopic(
		courseId: string,
		unitId: string,
		topic: Topic,
	): Promise<Course> {
		const rawTopic = {
			title: topic.title,
			type: topic.type,
			content: topic.content,
			videoUrl: topic.videoUrl,
			order: topic.order,
			requirements: topic.requirements ?? [],
		};

		const updated = await this.courseModel
			.findOneAndUpdate(
				{ _id: courseId },
				{ $push: { 'units.$[unit].topics': rawTopic } },
				{
					arrayFilters: [{ 'unit._id': unitId }],
					new: true,
					runValidators: true,
				},
			)
			.lean();

		if (!updated) {
			throw new NotFoundException(
				'Curso o unidad no encontrados para agregar el tópico.',
			);
		}
		return mapToDomainCourse(updated);
	}

	async updateTopic(
		courseId: string,
		unitId: string,
		topicId: string,
		topic: Partial<Topic>,
	): Promise<Course> {
		// Obtener curso completo
		const course = await this.courseModel.findById(courseId).lean();
		if (!course) {
			throw new NotFoundException('Curso no encontrado.');
		}

		// Buscar unidad
		const unit = course.units.find((u: any) => u._id.toString() === unitId);
		if (!unit) {
			throw new NotFoundException('Unidad no encontrada.');
		}

		// Buscar tópico a actualizar
		const topicToUpdate = unit.topics.find(
			(t: any) => t._id.toString() === topicId,
		);
		if (!topicToUpdate) {
			throw new NotFoundException('Tópico no encontrado.');
		}

		// Actualizar campos editables
		topicToUpdate.title = topic.title ?? topicToUpdate.title;
		topicToUpdate.type = topic.type ?? topicToUpdate.type;
		topicToUpdate.content = topic.content ?? topicToUpdate.content;
		topicToUpdate.videoUrl = topic.videoUrl ?? topicToUpdate.videoUrl;

		// Remover el tópico de la lista
		const remainingTopics = unit.topics.filter(
			(t: any) => t._id.toString() !== topicId,
		);

		// Insertar en la nueva posición
		const newOrder = topic.order ?? topicToUpdate.order;
		const clampedOrder = Math.max(1, Math.min(newOrder, unit.topics.length));
		remainingTopics.splice(clampedOrder - 1, 0, topicToUpdate);

		// Reordenar y recalcular requirements
		const reorderedTopics = remainingTopics.map((t: any, index: number) => {
			const newTopicOrder = index + 1;
			const newRequirements =
				newTopicOrder === 1
					? []
					: Array.from({ length: newTopicOrder - 1 }, (_, i) => i + 1);
			return {
				...t,
				order: newTopicOrder,
				requirements: newRequirements,
			};
		});

		// Reemplazar la unidad con la nueva lista de tópicos
		const updatedUnits = course.units.map((u: any) =>
			u._id.toString() === unitId ? { ...u, topics: reorderedTopics } : u,
		);

		// Actualizar el curso completo
		const updated = await this.courseModel
			.findByIdAndUpdate(
				courseId,
				{ units: updatedUnits },
				{ new: true, runValidators: true },
			)
			.lean();

		if (!updated) {
			throw new NotFoundException('Error al actualizar el tópico.');
		}

		return mapToDomainCourse(updated);
	}

	async removeTopic(
		courseId: string,
		unitId: string,
		topicId: string,
	): Promise<Course> {
		const course = await this.courseModel.findById(courseId).lean();
		if (!course) {
			throw new NotFoundException('Curso no encontrado.');
		}

		const unit = course.units.find((u: any) => u._id.toString() === unitId);
		if (!unit) {
			throw new NotFoundException('Unidad no encontrada.');
		}

		// Filtrar tópicos restantes
		const remainingTopics = unit.topics.filter(
			(t: any) => t._id.toString() !== topicId,
		);

		// Reasignar orden y requirements
		const reorderedTopics = remainingTopics.map((topic: any, index: number) => {
			const newOrder = index + 1;
			const newRequirements =
				newOrder === 1
					? []
					: Array.from({ length: newOrder - 1 }, (_, i) => i + 1);
			return {
				...topic,
				order: newOrder,
				requirements: newRequirements,
			};
		});

		// Reemplazar los tópicos en la unidad
		const updatedUnits = course.units.map((u: any) =>
			u._id.toString() === unitId ? { ...u, topics: reorderedTopics } : u,
		);

		// Actualizar el curso completo
		const updated = await this.courseModel
			.findByIdAndUpdate(
				courseId,
				{ units: updatedUnits },
				{ new: true, runValidators: true },
			)
			.lean();

		if (!updated) {
			throw new NotFoundException('Error al actualizar los tópicos.');
		}

		return mapToDomainCourse(updated);
	}
}
