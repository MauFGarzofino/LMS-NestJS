import { Injectable, NotFoundException } from '@nestjs/common';
import { Course } from '../../domain/entities/course.entity';
import { Topic } from '../../domain/entities/topic.entity';
import { TopicRepositoryInterface } from '../../domain/interfaces/topic-repository';
import { InjectModel } from '@nestjs/mongoose';
import { mapToDomainCourse } from '../mappers/course.mapper';
import { CourseModel } from '../schemas/course.schema';
import { Types } from 'mongoose';

@Injectable()
export class MongoTopicRepository implements TopicRepositoryInterface {
	constructor(
		@InjectModel(Course.name)
		private readonly courseModel: CourseModel,
	) {}

	async addTopic(courseId: string, unitId: string, topic: Topic): Promise<Course> {
		const { quizId, ...rest } = topic;

		const rawTopic = {
			...rest,
			...(quizId ? { quizId: new Types.ObjectId(quizId) } : {}),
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
			throw new NotFoundException('Curso o unidad no encontrados para agregar el tópico.');
		}

		return mapToDomainCourse(updated);
	}

	async updateTopic(courseId: string, unitId: string, topicId: string, topic: Partial<Topic>): Promise<Course> {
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

		// Buscar tópico
		const topicToUpdate = unit.topics.find((t: any) => t._id.toString() === topicId);
		if (!topicToUpdate) {
			throw new NotFoundException('Tópico no encontrado.');
		}

		// Actualizar campos editables
		topicToUpdate.title = topic.title ?? topicToUpdate.title;
		topicToUpdate.type = topic.type ?? topicToUpdate.type;
		topicToUpdate.completionType = topic.completionType ?? topicToUpdate.completionType;
		topicToUpdate.content = topic.content ?? topicToUpdate.content;
		topicToUpdate.videoUrl = topic.videoUrl ?? topicToUpdate.videoUrl;
		topicToUpdate.downloadUrl = topic.downloadUrl ?? topicToUpdate.downloadUrl;

		// Actualizar quizId si aplica
		if (topic.quizId !== undefined) {
			topicToUpdate.quizId = topic.quizId ? new Types.ObjectId(topic.quizId) : undefined;
		}

		// Reordenar si es necesario
		const remainingTopics = unit.topics.filter((t: any) => t._id.toString() !== topicId);
		const newOrder = topic.order ?? topicToUpdate.order;
		const clampedOrder = Math.max(1, Math.min(newOrder, unit.topics.length));
		remainingTopics.splice(clampedOrder - 1, 0, topicToUpdate);

		const reorderedTopics = remainingTopics.map((t: any, index: number) => ({
			...t,
			order: index + 1,
		}));

		// Actualizar unidades
		const updatedUnits = course.units.map((u: any) =>
			u._id.toString() === unitId ? { ...u, topics: reorderedTopics } : u,
		);

		const updated = await this.courseModel
			.findByIdAndUpdate(courseId, { units: updatedUnits }, { new: true, runValidators: true })
			.lean();

		if (!updated) {
			throw new NotFoundException('Error al actualizar el tópico.');
		}

		return mapToDomainCourse(updated);
	}

	async removeTopic(courseId: string, unitId: string, topicId: string): Promise<Course> {
		const course = await this.courseModel.findById(courseId).lean();
		if (!course) {
			throw new NotFoundException('Curso no encontrado.');
		}

		const unit = course.units.find((u: any) => u._id.toString() === unitId);
		if (!unit) {
			throw new NotFoundException('Unidad no encontrada.');
		}

		// Filtrar tópicos restantes
		const remainingTopics = unit.topics.filter((t: any) => t._id.toString() !== topicId);

		// Reordenar
		const reorderedTopics = remainingTopics.map((topic: any, index: number) => ({
			...topic,
			order: index + 1,
		}));

		// Reemplazar los tópicos en la unidad
		const updatedUnits = course.units.map((u: any) =>
			u._id.toString() === unitId ? { ...u, topics: reorderedTopics } : u,
		);

		// Actualizar el curso completo
		const updated = await this.courseModel
			.findByIdAndUpdate(courseId, { units: updatedUnits }, { new: true, runValidators: true })
			.lean();

		if (!updated) {
			throw new NotFoundException('Error al actualizar los tópicos.');
		}

		return mapToDomainCourse(updated);
	}
}
