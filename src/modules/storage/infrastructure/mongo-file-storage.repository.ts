import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { FileStorageRepositoryInterface } from '../domain/file-storage-repository.interface';
import { FileResource } from '../domain/file-resource.entity';
import { FileResourceDocument } from './file-resource.schema';
import { NotFoundException } from '@nestjs/common';

export class MongoFileStorageRepository implements FileStorageRepositoryInterface {
	constructor(
		@InjectModel('FileResource')
		private readonly fileResourceModel: Model<FileResourceDocument>,
	) {}
	async saveFile(file: FileResource): Promise<FileResource> {
		const created = await this.fileResourceModel.create(file);
		return new FileResource({
			_id: created._id.toString(),
			url: created.url,
			originalName: created.originalName,
			mimeType: created.mimeType,
			size: created.size,
			context: created.context,
			uploaderId: created.uploaderId?.toString(),
			courseId: created.courseId?.toString(),
			topicId: created.topicId?.toString(),
			progressId: created.progressId?.toString(),
			description: created.description,
			createdAt: created.createdAt,
			updatedAt: created.updatedAt,
		});
	}

	async findFilesByCourse(courseId: string): Promise<FileResource[]> {
		const files = await this.fileResourceModel.find({ courseId }).lean();
		return files.map(
			(doc) =>
				new FileResource({
					_id: doc._id.toString(),
					url: doc.url,
					originalName: doc.originalName,
					mimeType: doc.mimeType,
					size: doc.size,
					context: doc.context,
					uploaderId: doc.uploaderId?.toString(),
					courseId: doc.courseId?.toString(),
					topicId: doc.topicId?.toString(),
					progressId: doc.progressId?.toString(),
					description: doc.description,
					createdAt: doc.createdAt,
					updatedAt: doc.updatedAt,
				}),
		);
	}

	async deleteFile(id: string): Promise<void> {
		const result = await this.fileResourceModel.findByIdAndDelete(id);
		if (!result) {
			throw new NotFoundException('Archivo no encontrado');
		}
	}
}
