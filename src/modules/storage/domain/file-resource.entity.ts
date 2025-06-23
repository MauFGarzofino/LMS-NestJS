export class FileResource {
	id: string;
	title?: string;
	filename: string;
	originalName: string;
	mimeType: string;
	sizeInBytes: number;
	sizeInMb: number;
	context: 'subtopic' | 'resource' | 'task' | 'course-image' | 'profile';
	uploaderId: string;
	courseId?: string;
	unitId?: string;
	topicId?: string;
	subtopicId?: string;
	taskId?: string;
	progressId?: string;
	description?: string;
	createdAt?: Date;
	updatedAt?: Date;

	constructor(props: Partial<FileResource>) {
		this.id = props.id!;
		this.title = props.title;
		this.filename = props.filename!;
		this.originalName = props.originalName!;
		this.mimeType = props.mimeType!;
		this.sizeInBytes = props.sizeInBytes!;
		this.sizeInMb = props.sizeInMb!;
		this.context = props.context!;
		this.uploaderId = props.uploaderId!;
		this.courseId = props.courseId;
		this.unitId = props.unitId;
		this.topicId = props.topicId;
		this.subtopicId = props.subtopicId;
		this.taskId = props.taskId;
		this.progressId = props.progressId;
		this.description = props.description;
		this.createdAt = props.createdAt ?? new Date();
		this.updatedAt = props.updatedAt ?? new Date();
	}
}
