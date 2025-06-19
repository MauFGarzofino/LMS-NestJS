import { Task } from '../entities/task.entity';

export const TASK_REPOSITORY = 'TaskRepository';

export interface TaskRepositoryInterface {
	create(task: Task): Promise<Task>;

	findById(id: string): Promise<Task | null>;

	findBySlug(slug: string, courseId: string): Promise<Task | null>;

	findManyByCourse(courseId: string): Promise<Task[]>;

	update(taskId: string, update: Partial<Task>): Promise<Task>;

	delete(taskId: string): Promise<void>;

	existsSlugInCourse(slug: string, courseId: string): Promise<boolean>;
}
