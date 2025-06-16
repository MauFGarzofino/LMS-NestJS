import { InjectModel } from '@nestjs/mongoose';
import { Injectable, NotFoundException } from '@nestjs/common';
import { ProgressRepositoryInterface } from '../../domain/interfaces/progress-repository';
import { Progress } from '../../domain/entities/progress.entity';
import { ProgressModel } from '../schemas/progress.schema';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import { CourseModel } from 'src/modules/courses/infrastructure/schemas/course.schema';
import { mapToProgressEntity } from '../mappers/progress.mapper';

@Injectable()
export class MongoProgressRepository implements ProgressRepositoryInterface {
	constructor(
		@InjectModel(Progress.name)
		private readonly progressModel: ProgressModel,

		@InjectModel(Course.name)
		private readonly courseModel: CourseModel,
	) {}

	async addUnlockedTopic(userId: string, courseId: string, unitId: string, topicId: string): Promise<Progress> {
		const progressDoc = await this.progressModel.findOne({ userId, courseId });
		if (!progressDoc) throw new NotFoundException('Progreso no encontrado');

		const course = await this.courseModel.findById(courseId);
		if (!course) throw new NotFoundException('Curso no encontrado');

		const unit = course.units.find((u: any) => u._id?.toString() === unitId);
		if (!unit) throw new NotFoundException('Unidad no encontrada');

		const topic = unit.topics.find((t: any) => t._id?.toString() === topicId);
		if (!topic) throw new NotFoundException('Tópico no encontrado');

		// Reconstruir el nuevo arreglo de unidades de progreso
		let foundUnit = false;
		const newUnits = progressDoc.units.map((u) => {
			if (u.unitId !== unitId) return u;

			foundUnit = true;

			let foundTopic = false;
			const newTopics = u.topics.map((t) => {
				if (t.topicId !== topicId) return t;
				foundTopic = true;

				const existingSubtopics = new Set(t.subtopics.map((s) => s.subtopicId));
				const newSubtopics = topic.subtopics
					.map((s: any) => ({
						subtopicId: s._id.toString(),
						completed: false,
					}))
					.filter((s) => !existingSubtopics.has(s.subtopicId));

				return {
					...t,
					subtopics: [...t.subtopics, ...newSubtopics],
				};
			});

			if (!foundTopic) {
				newTopics.push({
					topicId,
					completed: false,
					progress: 0,
					subtopics: topic.subtopics.map((s: any) => ({
						subtopicId: s._id.toString(),
						completed: false,
					})),
				});
			}

			return {
				...u,
				topics: newTopics,
			};
		});

		if (!foundUnit) {
			newUnits.push({
				unitId,
				completed: false,
				topics: [
					{
						topicId,
						completed: false,
						progress: 0,
						subtopics: topic.subtopics.map((s: any) => ({
							subtopicId: s._id.toString(),
							completed: false,
						})),
					},
				],
			});
		}

		// Asignar el nuevo arreglo y guardar
		progressDoc.units = newUnits;
		await progressDoc.save();

		return mapToProgressEntity(progressDoc);
	}

	async markSubtopicAsCompleted(
		userId: string,
		courseId: string,
		unitId: string,
		topicId: string,
		subtopicId: string,
	): Promise<Progress> {
		const progressDoc = await this.progressModel.findOne({
			userId,
			courseId,
		});

		if (!progressDoc) {
			throw new NotFoundException('Progreso no encontrado');
		}

		const unit = progressDoc.units.find((u) => u.unitId === unitId);
		if (!unit) throw new NotFoundException('Unidad no encontrada');

		const topic = unit.topics.find((t) => t.topicId === topicId);
		if (!topic) throw new NotFoundException('Tópico no encontrado');

		const subtopic = topic.subtopics.find((s) => s.subtopicId === subtopicId);
		if (!subtopic) throw new NotFoundException('Subtópico no encontrado');

		subtopic.completed = true;

		// Recalcular progreso del tópico
		const total = topic.subtopics.length;
		const completedCount = topic.subtopics.filter((s) => s.completed).length;
		topic.progress = total > 0 ? Math.round((completedCount / total) * 100) : 0;
		topic.completed = completedCount === total;

		// Recalcular unidad si todos los tópicos están completos
		const allTopicsComplete = unit.topics.every((t) => t.completed);
		unit.completed = allTopicsComplete;

		await progressDoc.save();
		return mapToProgressEntity(progressDoc);
	}

	setAccessState(userId: string, courseId: string, state: 'activo' | 'inactivo'): Promise<void> {
		throw new Error('Method not implemented.');
	}

	deleteProgress(userId: string, courseId: string): Promise<void> {
		throw new Error('Method not implemented.');
	}

	// Creación del documento progreso de un estudiante en un curso
	async createProgress(progress: Progress): Promise<Progress> {
		const created = await this.progressModel.create({
			userId: progress.userId,
			courseId: progress.courseId,
			programId: progress.programId,
			enrollmentDate: progress.enrollmentDate,
			overallProgress: progress.overallProgress,
			state: progress.state,
			accessState: progress.accessState,
			units: progress.units.map((unit) => ({
				unitId: unit.unitId,
				completed: unit.completed,
				topics: unit.topics.map((topic) => ({
					topicId: topic.topicId,
					completed: topic.completed,
					progress: topic.progress,
					subtopics: topic.subtopics?.map((s) => ({
						subtopicId: s.subtopicId,
						completed: s.completed,
					})),
				})),
			})),
		});

		return mapToProgressEntity(created);
	}

	// cambiar a slug y utilizar el método findBySlug de programa y curso
	async findByUserAndCourse(userId: string, courseId: string): Promise<Progress | null> {
		const result = await this.progressModel.findOne({ userId, courseId }).lean();

		if (!result) return null;

		return mapToProgressEntity(result);
	}

	async existsByUserAndCourse(userId: string, courseId: string): Promise<boolean> {
		const exists = await this.progressModel.exists({ userId, courseId });
		return !!exists;
	}

	async findAllByCourse(courseId: string): Promise<Progress[]> {
		const docs = await this.progressModel.find({ courseId }).lean();

		if (!docs.length) throw new NotFoundException('No se encontraron progresos para este curso');

		return docs.map((doc) => mapToProgressEntity(doc));
	}

	async updateProgress(progress: Progress): Promise<Progress> {
		const updated = await this.progressModel.findByIdAndUpdate(
			progress.id,
			{
				userId: progress.userId,
				courseId: progress.courseId,
				programId: progress.programId,
				enrollmentDate: progress.enrollmentDate,
				overallProgress: progress.overallProgress,
				state: progress.state,
				accessState: progress.accessState,
				units: progress.units.map((unit) => ({
					unitId: unit.unitId,
					completed: unit.completed,
					topics: unit.topics.map((topic) => ({
						topicId: topic.topicId,
						completed: topic.completed,
						progress: topic.progress,
						subtopics: topic.subtopics?.map((s) => ({
							subtopicId: s.subtopicId,
							completed: s.completed,
						})),
					})),
				})),
			},
			{ new: true, runValidators: true },
		);

		if (!updated) {
			throw new NotFoundException('Progreso no encontrado');
		}

		return mapToProgressEntity(updated);
	}

	async findById(progressId: string): Promise<Progress | null> {
		const result = await this.progressModel.findById(progressId).lean();
		if (!result) return null;

		return mapToProgressEntity(result);
	}

	async findByUser(userId: string, programId?: string): Promise<Progress[]> {
		const query: Record<string, any> = { userId };

		if (programId) {
			query.programId = programId;
		}

		const docs = await this.progressModel.find(query).lean();
		return docs.map(mapToProgressEntity);
	}
}
