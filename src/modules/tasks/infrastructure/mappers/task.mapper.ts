import { Task } from '../../domain/entities/task.entity';
import { TaskDocument } from '../schemas/task.schema';

export function mapToDomainTask(doc: TaskDocument | any): Task {
	return new Task({
		id: doc._id.toString(),
		title: doc.title,
		slug: doc.slug,
		description: doc.description,
		dueDate: doc.dueDate,
		maxScore: doc.maxScore,
		courseId: doc.courseId.toString(),
		courseSlug: doc.courseSlug,
		unitId: doc.unitId?.toString(),
		unitSlug: doc.unitSlug,
		resources: doc.resources?.map((r) => r.toString()) ?? [],
		createdBy: doc.createdBy.toString(),
		createdAt: doc.createdAt,
		updatedAt: doc.updatedAt,
	});
}
