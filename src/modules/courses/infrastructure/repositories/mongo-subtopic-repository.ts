import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { SubtopicRepositoryInterface } from '../../domain/interfaces/subtopic-repository';
import { Question, QuestionOption, Subtopic } from '../../domain/entities/subtopic.entity';
import { InjectModel } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { CourseModel } from '../schemas/course.schema';
import { Course } from '../../domain/entities/course.entity';
import { generateSlug } from 'src/utils/middleware/generate-slug.middleware';
import { CompletionType, SubtopicType } from '../../domain/enums/subtopic-type.enum';

@Injectable()
export class MongoSubtopicRepository implements SubtopicRepositoryInterface {
	constructor(
		@InjectModel(Course.name)
		private readonly courseModel: CourseModel,
	) {}

	async addSubtopic(courseId: string, unitId: string, topicId: string, subtopic: Subtopic): Promise<Subtopic> {
		const course = await this.courseModel.findById(courseId).lean();
		if (!course) throw new NotFoundException('Curso no encontrado.');

		const unitIdStr = unitId.toString();
		const topicIdStr = topicId.toString();

		const unit = course.units?.find((u: any) => u._id?.toString?.() === unitIdStr);
		if (!unit) throw new NotFoundException('Unidad no encontrada.');

		const topic = unit.topics?.find((t: any) => t._id?.toString?.() === topicIdStr);
		if (!topic) throw new NotFoundException('Tópico no encontrado.');

		// --- Generar slug único
		const baseSlug = generateSlug(subtopic.title);
		let uniqueSlug = baseSlug;
		let i = 1;
		while (topic.subtopics?.some((s: any) => s.slug === uniqueSlug)) {
			uniqueSlug = `${baseSlug}-${i++}`;
		}

		// --- Calcular order
		const order = (topic.subtopics?.length ?? 0) + 1;

		// --- Construir el rawSubtopic con soporte a quiz embebido
		const rawSubtopic: any = {
			title: subtopic.title,
			slug: uniqueSlug,
			description: subtopic.description ?? '',
			order,
			type: subtopic.type,
			completionType: subtopic.completionType,
			videoUrl: subtopic.videoUrl,
			downloadUrl: subtopic.downloadUrl,
			content: subtopic.content,
			quiz: subtopic.quiz?.map((q) => ({
				title: q.title,
				questionText: q.questionText,
				options: q.options.map((opt) => ({
					text: opt.text,
					isCorrect: opt.isCorrect,
				})),
			})),
		};

		const updated = await this.courseModel
			.findOneAndUpdate(
				{ _id: courseId },
				{
					$push: {
						'units.$[unit].topics.$[topic].subtopics': rawSubtopic,
					},
				},
				{
					arrayFilters: [{ 'unit._id': new Types.ObjectId(unitId) }, { 'topic._id': new Types.ObjectId(topicId) }],
					new: true,
					runValidators: true,
				},
			)
			.lean();

		if (!updated) throw new NotFoundException('Error al agregar el subtópico.');

		const updatedUnit = updated.units.find((u: any) => u._id.equals(new Types.ObjectId(unitId)));
		const updatedTopic = updatedUnit?.topics.find((t: any) => t._id.equals(new Types.ObjectId(topicId)));

		if (!updatedTopic) {
			throw new InternalServerErrorException('No se pudo recuperar el tópico actualizado.');
		}

		const lastSubtopic = updatedTopic.subtopics?.[updatedTopic.subtopics.length - 1];
		if (!lastSubtopic) {
			throw new InternalServerErrorException('Subtópico no insertado correctamente.');
		}

		return new Subtopic({
			title: lastSubtopic.title,
			slug: lastSubtopic.slug,
			description: lastSubtopic.description,
			order: lastSubtopic.order,
			type: lastSubtopic.type as SubtopicType,
			completionType: lastSubtopic.completionType as CompletionType,
			videoUrl: lastSubtopic.videoUrl,
			downloadUrl: lastSubtopic.downloadUrl,
			content: lastSubtopic.content,
			quiz: lastSubtopic.quiz?.map(
				(q: any) =>
					new Question({
						title: q.title,
						questionText: q.questionText,
						options:
							q.options?.map(
								(opt: any) =>
									new QuestionOption({
										text: opt.text,
										isCorrect: opt.isCorrect,
									}),
							) ?? [],
					}),
			),
		});
	}

	async updateSubtopic(
		courseId: string,
		unitId: string,
		topicId: string,
		subtopicIndex: number,
		subtopic: Partial<Subtopic>,
	): Promise<Subtopic> {
		const course = await this.courseModel.findById(courseId).lean();
		if (!course) throw new NotFoundException('Curso no encontrado.');

		const unitIdStr = unitId.toString();
		const topicIdStr = topicId.toString();

		const unit = course.units?.find((u: any) => u._id?.toString() === unitIdStr);
		if (!unit) throw new NotFoundException('Unidad no encontrada.');

		const topic = unit.topics?.find((t: any) => t._id?.toString() === topicIdStr);
		if (!topic) throw new NotFoundException('Tópico no encontrado.');

		if (!Array.isArray(topic.subtopics) || subtopicIndex < 0 || subtopicIndex >= topic.subtopics.length) {
			throw new BadRequestException('Índice de subtópico inválido.');
		}

		const currentSubtopic = topic.subtopics[subtopicIndex] as SubtopicRaw;

		// Generar slug si cambia el título
		let newSlug = currentSubtopic.slug;
		if (subtopic.title && subtopic.title !== currentSubtopic.title) {
			const baseSlug = generateSlug(subtopic.title);
			let uniqueSlug = baseSlug;
			let i = 1;
			while (topic.subtopics.some((s, idx) => idx !== subtopicIndex && s.slug === uniqueSlug)) {
				uniqueSlug = `${baseSlug}-${i++}`;
			}
			newSlug = uniqueSlug;
		}

		interface SubtopicRaw {
			_id?: any;
			title: string;
			description?: string;
			slug: string;
			order: number;
			type: SubtopicType;
			completionType: CompletionType;
			videoUrl?: string;
			downloadUrl?: string;
			content?: string;
			quiz: any;
		}

		const newSubtopic: SubtopicRaw = {
			_id: currentSubtopic._id,
			slug: newSlug,
			description: subtopic.description ?? currentSubtopic.description,
			order: subtopic.order ?? currentSubtopic.order,
			title: subtopic.title ?? currentSubtopic.title,
			type: subtopic.type ?? currentSubtopic.type,
			completionType: subtopic.completionType ?? currentSubtopic.completionType,
			content: subtopic.hasOwnProperty('content') ? subtopic.content : currentSubtopic.content,
			videoUrl: subtopic.hasOwnProperty('videoUrl') ? subtopic.videoUrl : currentSubtopic.videoUrl,
			downloadUrl: subtopic.hasOwnProperty('downloadUrl') ? subtopic.downloadUrl : currentSubtopic.downloadUrl,
			quiz: subtopic.quiz
				? subtopic.quiz.map((q) => ({
						title: q.title,
						questionText: q.questionText,
						options: q.options.map((opt) => ({
							text: opt.text,
							isCorrect: opt.isCorrect,
						})),
					}))
				: currentSubtopic.quiz,
		};

		// Reordenamiento
		const clampedOrder = Math.max(1, Math.min(newSubtopic.order, topic.subtopics.length));
		const remainingSubtopics = topic.subtopics.filter((_, idx) => idx !== subtopicIndex);
		remainingSubtopics.splice(clampedOrder - 1, 0, newSubtopic);

		const reorderedSubtopics = remainingSubtopics.map((s: any, index: number) => ({
			...s,
			order: index + 1,
		}));

		// Reconstruir estructura
		const updatedUnits = course.units.map((u: any) => {
			if (u._id.toString() === unitIdStr) {
				return {
					...u,
					topics: u.topics.map((t: any) => {
						if (t._id.toString() === topicIdStr) {
							return { ...t, subtopics: reorderedSubtopics };
						}
						return t;
					}),
				};
			}
			return u;
		});

		// Guardar en base de datos
		const updated = await this.courseModel
			.findByIdAndUpdate(courseId, { units: updatedUnits }, { new: true, runValidators: true })
			.lean();

		if (!updated) {
			throw new NotFoundException('Error al actualizar el subtópico.');
		}

		const updatedUnit = updated.units.find((u: any) => u._id.toString() === unitIdStr);
		const updatedTopic = updatedUnit?.topics.find((t: any) => t._id.toString() === topicIdStr);

		if (!updatedTopic) {
			throw new InternalServerErrorException('No se pudo recuperar el tópico actualizado.');
		}

		const updatedSubtopicRaw = updatedTopic.subtopics.find((s: any) => s.slug === newSlug);
		if (!updatedSubtopicRaw) {
			throw new InternalServerErrorException('No se pudo recuperar el subtópico actualizado.');
		}

		const raw = updatedSubtopicRaw as SubtopicRaw;

		return new Subtopic({
			id: raw._id?.toString?.(),
			title: raw.title,
			slug: raw.slug,
			description: raw.description,
			order: raw.order,
			type: raw.type,
			completionType: raw.completionType,
			videoUrl: raw.videoUrl,
			downloadUrl: raw.downloadUrl,
			content: raw.content,
			quiz: raw.quiz?.map(
				(q: any) =>
					new Question({
						title: q.title,
						questionText: q.questionText,
						options:
							q.options?.map(
								(opt: any) =>
									new QuestionOption({
										text: opt.text,
										isCorrect: opt.isCorrect,
									}),
							) ?? [],
					}),
			),
		});
	}

	async removeSubtopic(courseId: string, unitId: string, topicId: string, subtopicIndex: number): Promise<Subtopic> {
		const course = await this.courseModel.findById(courseId).lean();
		if (!course) throw new NotFoundException('Curso no encontrado.');

		const unitIdStr = unitId.toString();
		const topicIdStr = topicId.toString();

		const unit = course.units.find((u: any) => u._id?.toString?.() === unitIdStr);
		if (!unit) throw new NotFoundException('Unidad no encontrada.');

		const topic = unit.topics.find((t: any) => t._id?.toString?.() === topicIdStr);
		if (!topic) throw new NotFoundException('Tópico no encontrado.');

		if (!Array.isArray(topic.subtopics) || subtopicIndex < 0 || subtopicIndex >= topic.subtopics.length) {
			throw new BadRequestException('Índice de subtópico inválido.');
		}

		const removedSubtopic = topic.subtopics[subtopicIndex];

		const remainingSubtopics = topic.subtopics.filter((_, idx) => idx !== subtopicIndex);

		const reorderedSubtopics = remainingSubtopics.map((s: any, index: number) => ({
			...s,
			order: index + 1,
		}));

		const updatedUnits = course.units.map((u: any) => {
			if (u._id.toString() === unitIdStr) {
				return {
					...u,
					topics: u.topics.map((t: any) => {
						if (t._id.toString() === topicIdStr) {
							return { ...t, subtopics: reorderedSubtopics };
						}
						return t;
					}),
				};
			}
			return u;
		});

		const updated = await this.courseModel
			.findByIdAndUpdate(courseId, { units: updatedUnits }, { new: true, runValidators: true })
			.lean();

		if (!updated) {
			throw new NotFoundException('Error al eliminar el subtópico.');
		}

		interface SubtopicRaw {
			_id?: any;
			title: string;
			slug: string;
			description?: string;
			order: number;
			type: SubtopicType;
			completionType: CompletionType;
			videoUrl?: string;
			downloadUrl?: string;
			content?: string;
			quizId?: any;
		}

		const raw = removedSubtopic as SubtopicRaw;

		return new Subtopic({
			id: raw._id?.toString?.(),
			title: raw.title,
			slug: raw.slug,
			description: raw.description,
			order: raw.order,
			type: raw.type,
			completionType: raw.completionType,
			videoUrl: raw.videoUrl,
			downloadUrl: raw.downloadUrl,
			content: raw.content,
			quiz: raw.quizId,
		});
	}

	async getSubtopics(courseId: string, unitId: string, topicId: string): Promise<Subtopic[]> {
		const course = await this.courseModel.findById(courseId).lean();

		if (!course) {
			throw new NotFoundException('Curso no encontrado.');
		}

		const unit = course.units?.find((u: any) => u._id?.toString() === unitId.toString());
		if (!unit) {
			throw new NotFoundException('Unidad no encontrada.');
		}

		const topic = unit.topics?.find((t: any) => t._id?.toString() === topicId.toString());
		if (!topic) {
			throw new NotFoundException('Tópico no encontrado.');
		}

		const subtopics = (topic.subtopics ?? []).map((s: any) => {
			return new Subtopic({
				id: s._id?.toString(),
				title: s.title,
				slug: s.slug,
				description: s.description,
				order: s.order,
				type: s.type,
				completionType: s.completionType,
				videoUrl: s.videoUrl,
				downloadUrl: s.downloadUrl,
				content: s.content,
				quiz: s.quiz,
			});
		});

		return subtopics;
	}
}
