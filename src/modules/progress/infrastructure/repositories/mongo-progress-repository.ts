import { InjectModel } from '@nestjs/mongoose';
import { Injectable, NotFoundException } from '@nestjs/common';
import { ProgressRepositoryInterface } from '../../domain/interfaces/progress-repository';
import { Progress } from '../../domain/entities/progress.entity';
import { ProgressModel } from '../schemas/progress.schema';
import { mapToDomainProgress } from '../mappers/progress.mapper';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import { CourseModel } from 'src/modules/courses/infrastructure/schemas/course.schema';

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
		const created = await new this.progressModel({
			userId: progress.userId,
			courseId: progress.courseId,
			programId: progress.programId,
			enrollmentDate: progress.enrollmentDate ?? new Date(),
			overallProgress: 0,
			units: progress.units ?? [],
		}).save();

		return mapToDomainProgress(created);
	}

	// cambiar a slug y utilizar el método findBySlug de programa y curso
	async findByUserAndCourse(userId: string, courseId: string): Promise<Progress | null> {
		const result = await this.progressModel.findOne({ userId, courseId }).lean();

		if (!result) return null;

		return mapToDomainProgress(result);
	}

	async existsByUserAndCourse(userId: string, courseId: string): Promise<boolean> {
		const exists = await this.progressModel.exists({ userId, courseId });
		return !!exists;
	}

	async findAllByCourse(courseId: string): Promise<Progress[]> {
		const docs = await this.progressModel.find({ courseId }).lean();

		if (!docs.length) throw new NotFoundException('No se encontraron progresos para este curso');

		return docs.map((doc) => mapToDomainProgress(doc));
	}

	async updateProgress(progress: Progress): Promise<Progress> {
		const updated = await this.progressModel
			.findByIdAndUpdate(
				progress._id,
				{
					$set: {
						overallProgress: progress.overallProgress,
						units: progress.units,
					},
				},
				{ new: true },
			)
			.lean();

		if (!updated) {
			throw new NotFoundException('Progress not found');
		}

		return mapToDomainProgress(updated);
	}

	async findById(progressId: string): Promise<Progress | null> {
		const result = await this.progressModel.findById(progressId).lean();
		if (!result) return null;

		return mapToDomainProgress(result);
	}

	async findByUser(userId: string, programId?: string): Promise<Progress[]> {
		const query: Record<string, any> = { userId };

		if (programId) {
			query.programId = programId;
		}

		const docs = await this.progressModel.find(query).lean();
		return docs.map(mapToDomainProgress);
	}
}
