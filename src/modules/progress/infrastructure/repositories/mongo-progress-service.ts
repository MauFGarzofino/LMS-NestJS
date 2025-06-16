import { Injectable } from '@nestjs/common';
import { ProgressServiceInterface } from '../../domain/interfaces/progress-service.interface';
import { MongoProgressRepository } from './mongo-progress-repository';
import { Progress } from '../../domain/entities/progress.entity';
import { TopicProgress } from '../../domain/entities/topic-progress.entity';
import { UnitProgress } from '../../domain/entities/unit-progress.entity';
import { MongoUnitProgressRepository } from './mongo-unit-progress-repository';
import { MongoTopicProgressRepository } from './mongo-topic-progress-repository';

@Injectable()
export class MongoProgressService implements ProgressServiceInterface {
	constructor(
		private readonly progressRepo: MongoProgressRepository,
		private readonly unitProgressRepo: MongoUnitProgressRepository,
		private readonly topicProgressRepo: MongoTopicProgressRepository,
	) {}
	async addUnlockedTopic(userId: string, courseId: string, unitId: string, topicId: string): Promise<Progress> {
		return this.progressRepo.addUnlockedTopic(userId, courseId, unitId, topicId);
	}

	async markSubtopicAsCompleted(
		userId: string,
		courseId: string,
		unitId: string,
		topicId: string,
		subtopicId: string,
	): Promise<Progress> {
		return this.progressRepo.markSubtopicAsCompleted(userId, courseId, unitId, topicId, subtopicId);
	}
	setAccessState(userId: string, courseId: string, state: 'activo' | 'inactivo'): Promise<void> {
		throw new Error('Method not implemented.');
	}
	deleteProgress(userId: string, courseId: string): Promise<void> {
		throw new Error('Method not implemented.');
	}

	async findById(progressId: string): Promise<Progress | null> {
		return await this.progressRepo.findById(progressId);
	}

	async createProgress(progress: Progress): Promise<Progress> {
		return await this.progressRepo.createProgress(progress);
	}
	async findByUserAndCourse(userId: string, courseId: string): Promise<Progress | null> {
		return await this.progressRepo.findByUserAndCourse(userId, courseId);
	}

	async findAllByCourse(courseId: string): Promise<Progress[]> {
		return this.progressRepo.findAllByCourse(courseId);
	}

	async updateProgress(progress: Progress): Promise<Progress> {
		return this.progressRepo.updateProgress(progress);
	}

	async markUnitCompleted(progressId: string, unitId: string): Promise<UnitProgress | null> {
		return this.unitProgressRepo.markUnitCompleted(progressId, unitId);
	}

	async markTopicCompleted(
		progressId: string,
		unitId: string,
		topicId: string,
		score?: number,
	): Promise<TopicProgress> {
		return this.topicProgressRepo.markTopicCompleted(progressId, unitId, topicId, score);
	}

	async existsByUserAndCourse(userId: string, courseId: string): Promise<boolean> {
		return this.progressRepo.existsByUserAndCourse(userId, courseId);
	}

	async findByUser(userId: string, programId?: string): Promise<Progress[]> {
		return this.progressRepo.findByUser(userId, programId);
	}
}
