import { InjectModel } from '@nestjs/mongoose';
import { Injectable, NotFoundException } from '@nestjs/common';
import { ProgressRepositoryInterface } from '../../domain/interfaces/progress-repository';
import { Progress } from '../../domain/entities/progress.entity';
import { ProgressModel } from '../schemas/progress.schema';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import { CourseModel } from 'src/modules/courses/infrastructure/schemas/course.schema';
import { mapToProgressEntity } from '../mappers/progress.mapper';
import { Types } from 'mongoose';
import { SidebarCourseDto } from '../../presentation/dtos/side-bar/side-bar-courses.dto';

@Injectable()
export class MongoProgressRepository implements ProgressRepositoryInterface {
	constructor(
		@InjectModel(Progress.name)
		private readonly progressModel: ProgressModel,

		@InjectModel(Course.name)
		private readonly courseModel: CourseModel,
	) {}

	// Creación del documento progreso de un estudiante en un curso
	async createProgress(progress: Progress): Promise<Progress> {
		const created = await this.progressModel.create({
			userId: new Types.ObjectId(progress.userId),
			courseId: new Types.ObjectId(progress.courseId),
			courseSlug: progress.courseSlug,
			programId: new Types.ObjectId(progress.programId),
			enrollmentDate: progress.enrollmentDate,
			overallProgress: progress.overallProgress,
			state: progress.state,
			accessState: progress.accessState,
			units: progress.units.map((unit) => ({
				unitId: new Types.ObjectId(unit.unitId),
				unitSlug: unit.unitSlug,
				completed: unit.completed,
				unlocked: unit.unlocked,
				topics: unit.topics.map((topic) => ({
					topicId: new Types.ObjectId(topic.topicId),
					topicSlug: topic.topicSlug,
					completed: topic.completed,
					unlocked: topic.unlocked,
					progress: topic.progress,
					subtopics: topic.subtopics?.map((s) => ({
						subtopicId: new Types.ObjectId(s.subtopicId),
						subtopicSlug: s.subtopicSlug,
						completed: s.completed,
						unlocked: s.unlocked,
					})),
				})),
			})),
		});

		return mapToProgressEntity(created);
	}

	async markSubtopicAsCompleted(
		userId: string,
		courseId: string,
		unitId: string,
		topicId: string,
		subtopicId: string,
	): Promise<Progress> {
		const progressDoc = await this.progressModel.findOne({ userId, courseId });
		if (!progressDoc) {
			throw new NotFoundException('Progreso no encontrado');
		}

		// Buscar unidad
		const unit = progressDoc.units.find((u) => u.unitId === unitId);
		if (!unit) throw new NotFoundException('Unidad no encontrada en el progreso');

		// Buscar tópico
		const topic = unit.topics.find((t) => t.topicId === topicId);
		if (!topic) throw new NotFoundException('Tópico no encontrado en el progreso');

		// Buscar subtópico
		const subtopic = topic.subtopics.find((s) => s.subtopicId === subtopicId);
		if (!subtopic) throw new NotFoundException('Subtópico no encontrado en el progreso');

		// Si ya está completo
		if (subtopic.completed) return mapToProgressEntity(progressDoc);

		// Marcar subtópico como completado
		subtopic.completed = true;

		// Recalcular progreso del tópico
		const totalSubtopics = topic.subtopics.length;
		const completedSubtopics = topic.subtopics.filter((s) => s.completed).length;
		topic.progress = Math.round((completedSubtopics / totalSubtopics) * 100);
		topic.completed = topic.progress === 100;

		// Si el tópico se completó, intentar desbloquear el siguiente
		if (topic.completed) {
			const topicIndex = unit.topics.findIndex((t) => t.topicId === topicId);

			// Intentar desbloquear el siguiente tópico dentro de la misma unidad
			if (topicIndex !== -1 && topicIndex < unit.topics.length - 1) {
				const nextTopic = unit.topics[topicIndex + 1];
				if (!nextTopic.unlocked) {
					nextTopic.unlocked = true;
					// Desbloqueamos todos los subtópicos del siguiente tópico
					nextTopic.subtopics.forEach((s) => (s.unlocked = true));
				}
			} else {
				// Si no hay más tópicos, intentar desbloquear el primer tópico de la siguiente unidad
				const unitIndex = progressDoc.units.findIndex((u) => u.unitId === unitId);
				if (unitIndex !== -1 && unitIndex < progressDoc.units.length - 1) {
					const nextUnit = progressDoc.units[unitIndex + 1];
					if (!nextUnit.unlocked) nextUnit.unlocked = true;

					const firstTopic = nextUnit.topics[0];
					if (firstTopic && !firstTopic.unlocked) {
						firstTopic.unlocked = true;
						firstTopic.subtopics.forEach((s) => (s.unlocked = true));
					}
				}
			}
		}

		// Recalcular estado de la unidad
		unit.completed = unit.topics.every((t) => t.completed);

		// Recalcular estado general del curso
		const totalUnits = progressDoc.units.length;
		const completedUnits = progressDoc.units.filter((u) => u.completed).length;
		progressDoc.overallProgress = Math.round((completedUnits / totalUnits) * 100);
		progressDoc.state = progressDoc.overallProgress === 100 ? 'Finalizado' : 'En progreso';

		await progressDoc.save();
		return mapToProgressEntity(progressDoc);
	}

	async getProgressByUserAndCourseIds(userId: string, courseIds: string[]): Promise<Record<string, number>> {
		const objectCourseIds = courseIds.map((id) => new Types.ObjectId(id));
		const userObjectId = new Types.ObjectId(userId);

		const progresses = await this.progressModel
			.find({ userId: userObjectId, courseId: { $in: objectCourseIds } })
			.lean();

		const result: Record<string, number> = {};

		for (const progress of progresses) {
			result[progress.courseId.toString()] = progress.overallProgress ?? 0;
		}

		return result;
	}

	async getProgressByUserAndCourse(userId: string, courseId: string): Promise<Progress | null> {
		const doc = await this.progressModel
			.findOne({
				userId: new Types.ObjectId(userId),
				courseId: new Types.ObjectId(courseId),
			})
			.lean();

		return mapToProgressEntity(doc);
	}

	async getAllProgressesByUser(userId: string): Promise<Progress[]> {
		const docs = await this.progressModel
			.find({
				userId: new Types.ObjectId(userId),
			})
			.sort({ createdAt: -1 })
			.lean();

		return docs.map(mapToProgressEntity);
	}

	async existsByUserAndCourse(userId: string, courseId: string): Promise<boolean> {
		const exists = await this.progressModel.exists({
			userId: new Types.ObjectId(userId),
			courseId: new Types.ObjectId(courseId),
		});
		return !!exists;
	}

	async update(progress: Progress): Promise<void> {
		await this.progressModel.updateOne({ _id: new Types.ObjectId(progress.id) }, progress).exec();
	}

	async findSidebarProgressByProgramAcronym(userId: string, programAcronym: string): Promise<SidebarCourseDto[]> {
		const userObjectId = new Types.ObjectId(userId);

		const pipeline = [
			{
				$match: {
					userId: userObjectId,
				},
			},
			{
				$lookup: {
					from: 'courses',
					localField: 'courseId',
					foreignField: '_id',
					as: 'course',
				},
			},
			{ $unwind: '$course' },
			{
				$lookup: {
					from: 'programs',
					localField: 'course.programId',
					foreignField: '_id',
					as: 'program',
				},
			},
			{ $unwind: '$program' },
			{
				$match: {
					'program.acronym': programAcronym,
				},
			},
			{
				$project: {
					courseSlug: '$course.slug',
					courseName: '$course.name',
					units: {
						$map: {
							input: '$units',
							as: 'unit',
							in: {
								slug: '$$unit.unitSlug',
								title: '$$unit.unitSlug', // solo si no tienes título, si lo tienes cámbialo
								completed: '$$unit.completed',
								unlocked: '$$unit.unlocked',
								topics: {
									$map: {
										input: '$$unit.topics',
										as: 'topic',
										in: {
											slug: '$$topic.topicSlug',
											title: '$$topic.topicSlug', // igual, usar título real si está disponible
											completed: '$$topic.completed',
											unlocked: '$$topic.unlocked',
										},
									},
								},
							},
						},
					},
				},
			},
		];

		const docs = await this.progressModel.aggregate(pipeline);

		return docs.map((doc) => ({
			slug: doc.courseSlug,
			name: doc.courseName,
			units: doc.units.map((unit) => ({
				slug: unit.slug,
				title: unit.title,
				completed: unit.completed,
				unlocked: unit.unlocked,
				topics: unit.topics.map((topic) => ({
					slug: topic.slug,
					title: topic.title,
					completed: topic.completed,
					unlocked: topic.unlocked,
				})),
			})),
		}));
	}
}
