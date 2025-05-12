export class FileResource {
	_id?: string;
	url: string;
	originalName: string;
	mimeType: string;
	size: number;
	context: 'video' | 'resource' | 'task';
	uploaderId?: string;
	courseId?: string;
	topicId?: string;
	progressId?: string;
	description?: string;
	createdAt?: Date;
	updatedAt?: Date;

	constructor(partial: Partial<FileResource>) {
		Object.assign(this, partial);
	}
}
