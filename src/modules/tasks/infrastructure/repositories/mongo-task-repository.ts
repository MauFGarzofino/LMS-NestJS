import { Injectable } from '@nestjs/common';
import { Task } from '../../domain/entities/task.entity';
import { TaskRepositoryInterface } from '../../domain/interfaces/task-repository.interface';
import { InjectModel } from '@nestjs/mongoose';
import { TaskModel } from '../schemas/task.schema';
import { mapToDomainTask } from '../mappers/task.mapper';

@Injectable()
export class MongoTaskRepository implements TaskRepositoryInterface {
	constructor(
		@InjectModel(Task.name)
		private readonly taskModel: TaskModel,
	) {}

	async create(task: Task): Promise<Task> {
		const created = await this.taskModel.create({
			title: task.title,
			slug: task.slug,
			description: task.description,
			dueDate: task.dueDate,
			maxScore: task.maxScore,
			courseId: task.courseId,
			courseSlug: task.courseSlug,
			unitId: task.unitId,
			unitSlug: task.unitSlug,
			resources: task.resources,
			createdBy: task.createdBy,
		});

		return mapToDomainTask(created);
	}

	async findById(id: string): Promise<Task | null> {
		const task = await this.taskModel.findById(id).lean();
		return task ? mapToDomainTask(task) : null;
	}

	async findBySlug(slug: string, courseId: string): Promise<Task | null> {
		const task = await this.taskModel.findOne({ slug, courseId }).lean();

		return task ? mapToDomainTask(task) : null;
	}

	async existsSlugInCourse(slug: string, courseId: string): Promise<boolean> {
		const count = await this.taskModel.countDocuments({ slug, courseId });
		return count > 0;
	}

	findManyByCourse(courseId: string): Promise<Task[]> {
		throw new Error('Method not implemented.');
	}

	update(taskId: string, update: Partial<Task>): Promise<Task> {
		throw new Error('Method not implemented.');
	}

	delete(taskId: string): Promise<void> {
		throw new Error('Method not implemented.');
	}
}
