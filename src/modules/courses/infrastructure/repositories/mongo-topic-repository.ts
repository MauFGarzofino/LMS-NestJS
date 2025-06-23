import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { Course } from '../../domain/entities/course.entity';
import { Topic } from '../../domain/entities/topic.entity';
import { TopicRepositoryInterface } from '../../domain/interfaces/topic-repository';
import { InjectModel } from '@nestjs/mongoose';
import { CourseModel } from '../schemas/course.schema';
import { Types } from 'mongoose';
import { generateSlug } from 'src/utils/middleware/generate-slug.middleware';
import { Subtopic } from '../../domain/entities/subtopic.entity';

@Injectable()
export class MongoTopicRepository implements TopicRepositoryInterface {
	constructor(
		@InjectModel(Course.name)
		private readonly courseModel: CourseModel,
	) {}

	async addTopic(courseId: string, unitId: string, topic: Topic): Promise<Topic> {
		const course = await this.courseModel.findById(courseId).lean();

		if (!course) {
			throw new NotFoundException('Curso no encontrado.');
		}

		const unitIdStr = unitId.toString();

		const unit = course.units?.find((u: any) => {
			const currentId = u._id?.toString?.();
			return currentId === unitIdStr;
		});

		if (!unit) {
			throw new NotFoundException('Unidad no encontrada.');
		}

		// Validar slug único dentro de los tópicos
		const baseSlug = generateSlug(topic.title);
		let uniqueSlug = baseSlug;
		let i = 1;

		while (unit.topics?.some((t: any) => t.slug === uniqueSlug)) {
			uniqueSlug = `${baseSlug}-${i++}`;
		}

		const order = (unit.topics?.length ?? 0) + 1;

		const rawTopic = {
			title: topic.title,
			slug: uniqueSlug,
			description: topic.description,
			order,
			subtopics:
				topic.subtopics?.map((s) => ({
					type: s.type,
					completionType: s.completionType,
					videoUrl: s.videoUrl,
					downloadUrl: s.downloadUrl,
					content: s.content,
					quiz: s.quiz,
				})) ?? [],
		};

		// Agregar el tópico y devolver el nuevo desde el array actualizado
		const updated = await this.courseModel
			.findOneAndUpdate(
				{ _id: courseId },
				{ $push: { 'units.$[unit].topics': rawTopic } },
				{
					arrayFilters: [{ 'unit._id': new Types.ObjectId(unitId) }],
					new: true,
					runValidators: true,
				},
			)
			.lean();

		if (!updated) {
			throw new NotFoundException('Error al agregar el tópico.');
		}

		const unitIdObj = new Types.ObjectId(unitId);
		const updatedUnit = updated.units.find((u: any) => u._id.equals(unitIdObj));
		const addedTopic = updatedUnit?.topics?.find((t: any) => t.slug === uniqueSlug);

		if (!addedTopic) {
			throw new InternalServerErrorException('No se pudo recuperar el tópico recién creado.');
		}

		return new Topic({
			...addedTopic,
			subtopics: (addedTopic.subtopics ?? []).map(
				(s: any) =>
					new Subtopic({
						type: s.type,
						completionType: s.completionType,
						videoUrl: s.videoUrl,
						downloadUrl: s.downloadUrl,
						content: s.content,
						quiz: s.quiz,
					}),
			),
		});
	}

	async updateTopic(courseId: string, unitId: string, topicId: string, partial: Partial<Topic>): Promise<Topic> {
		const course = await this.courseModel.findById(courseId).lean();
		if (!course) {
			throw new NotFoundException('Curso no encontrado.');
		}

		const unitIdStr = unitId.toString();
		const topicIdStr = topicId.toString();

		// Buscar unidad
		const unit = course.units?.find((u: any) => u._id?.toString?.() === unitIdStr);
		if (!unit) {
			throw new NotFoundException('Unidad no encontrada.');
		}

		// Buscar tópico dentro de la unidad
		const topicToUpdate = unit.topics?.find((t: any) => t._id?.toString?.() === topicIdStr);
		if (!topicToUpdate) {
			throw new NotFoundException('Tópico no encontrado.');
		}

		// Actualizar campos
		topicToUpdate.title = partial.title ?? topicToUpdate.title;
		topicToUpdate.description = partial.description ?? topicToUpdate.description;

		// Actualizar slug si cambia el título
		const baseSlug = generateSlug(topicToUpdate.title);
		let uniqueSlug = baseSlug;
		let i = 1;
		while (unit.topics?.some((t: any) => t._id.toString() !== topicIdStr && t.slug === uniqueSlug)) {
			uniqueSlug = `${baseSlug}-${i++}`;
		}
		topicToUpdate.slug = uniqueSlug;

		// Reordenamiento
		const newOrder = partial.order ?? topicToUpdate.order;
		const remainingTopics = unit.topics.filter((t: any) => t._id.toString() !== topicIdStr);
		const clampedOrder = Math.max(1, Math.min(newOrder, unit.topics.length));
		remainingTopics.splice(clampedOrder - 1, 0, topicToUpdate);

		const reorderedTopics = remainingTopics.map((t: any, index: number) => ({
			...t,
			order: index + 1,
		}));

		// Reconstruir el arreglo de unidades
		const updatedUnits = course.units.map((u: any) =>
			u._id.toString() === unitIdStr ? { ...u, topics: reorderedTopics } : u,
		);

		// Actualizar en base de datos
		const updated = await this.courseModel
			.findByIdAndUpdate(courseId, { units: updatedUnits }, { new: true, runValidators: true })
			.lean();

		if (!updated) {
			throw new NotFoundException('Error al actualizar el tópico.');
		}

		// Recuperar el tópico actualizado
		const updatedUnit = updated.units.find((u: any) => u._id.toString() === unitIdStr);
		const updatedTopic = updatedUnit?.topics.find((t: any) => t._id.toString() === topicIdStr);

		if (!updatedTopic) {
			throw new InternalServerErrorException('No se pudo obtener el tópico actualizado.');
		}

		// Mapear a entidad
		return new Topic({
			...updatedTopic,
			subtopics: (updatedTopic.subtopics ?? []).map(
				(s: any) =>
					new Subtopic({
						id: s._id?.toString?.() ?? '',
						title: s.title ?? '',
						slug: s.slug ?? '',
						order: s.order ?? 0,
						type: s.type,
						completionType: s.completionType,
						videoUrl: s.videoUrl,
						downloadUrl: s.downloadUrl,
						content: s.content,
						quiz: s.quiz?.map((q: any) => ({
							title: q.title ?? '',
							questionText: q.questionText ?? '',
							options: (q.options ?? []).map((opt: any) => ({
								text: opt.text ?? '',
								isCorrect: opt.isCorrect ?? false,
							})),
						})),
					}),
			),
		});
	}

	async removeTopic(courseId: string, unitId: string, topicId: string): Promise<void> {
		const course = await this.courseModel.findById(courseId).lean();
		if (!course) {
			throw new NotFoundException('Curso no encontrado.');
		}

		const unitIdStr = unitId.toString();
		const topicIdStr = topicId.toString();

		// Buscar unidad
		const unit = course.units.find((u: any) => u._id?.toString?.() === unitIdStr);
		if (!unit) {
			throw new NotFoundException('Unidad no encontrada.');
		}

		// Filtrar tópicos eliminando el indicado
		const remainingTopics = unit.topics.filter((t: any) => t._id?.toString?.() !== topicIdStr);

		// Si no se eliminó ninguno, el id no coincidía
		if (remainingTopics.length === unit.topics.length) {
			throw new NotFoundException('Tópico no encontrado para eliminar.');
		}

		// Reordenar tópicos
		const reorderedTopics = remainingTopics.map((topic: any, index: number) => ({
			...topic,
			order: index + 1,
		}));

		// Reconstruir lista de unidades
		const updatedUnits = course.units.map((u: any) =>
			u._id.toString() === unitIdStr ? { ...u, topics: reorderedTopics } : u,
		);

		// Guardar en base de datos
		const updated = await this.courseModel
			.findByIdAndUpdate(courseId, { units: updatedUnits }, { new: true, runValidators: true })
			.lean();

		if (!updated) {
			throw new NotFoundException('Error al eliminar el tópico.');
		}
	}

	async getTopics(courseId: string, unitId: string): Promise<Topic[]> {
		const course = await this.courseModel.findById(courseId).lean();

		if (!course) {
			throw new NotFoundException('Curso no encontrado.');
		}

		const unit = course.units?.find((u: any) => u._id.toString() === unitId);
		if (!unit) {
			throw new NotFoundException('Unidad no encontrada.');
		}

		const topics = (unit.topics ?? []).map(
			(t: any) =>
				new Topic({
					...t,
					subtopics: (t.subtopics ?? []).filter((s: any) => !!s).map((s: any) => new Subtopic(s)),
				}),
		);

		return topics;
	}
}
