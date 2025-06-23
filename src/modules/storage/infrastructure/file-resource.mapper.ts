import { FileResource } from '../domain/file-resource.entity';

export function mapToFileResourceEntity(doc: any): FileResource {
	return new FileResource({
		id: doc._id?.toString(),
		filename: doc.filename,
		originalName: doc.originalName,
		mimeType: doc.mimeType,
		sizeInMb: doc.size,
		context: doc.context,
		uploaderId: doc.uploaderId?.toString(),
		courseId: doc.courseId?.toString(),
		unitId: doc.unitId?.toString(),
		topicId: doc.topicId?.toString(),
		subtopicId: doc.subtopicId?.toString(),
		taskId: doc.taskId?.toString(),
		progressId: doc.progressId?.toString(),
		description: doc.description,
		createdAt: doc.createdAt,
		updatedAt: doc.updatedAt,
	});
}
