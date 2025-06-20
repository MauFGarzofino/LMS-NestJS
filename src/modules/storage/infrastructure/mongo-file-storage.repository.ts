import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FileStorageRepositoryInterface } from '../domain/file-storage-repository.interface';
import { FileResource } from '../domain/file-resource.entity';
import { FileResourceDocument } from './file-resource.schema';
import { NotFoundException } from '@nestjs/common';

export class MongoFileStorageRepository implements FileStorageRepositoryInterface {
	constructor(
		@InjectModel(FileResource.name)
		private readonly fileResourceModel: Model<FileResourceDocument>,
	) {}

	async saveFile(file: FileResource): Promise<FileResource> {
		const created = await this.fileResourceModel.create({
			title: file.title,
			filename: file.filename,
			originalName: file.originalName,
			mimeType: file.mimeType,
			sizeInBytes: file.sizeInBytes,
			sizeInMb: file.sizeInMb,
			context: file.context,
			uploaderId: file.uploaderId,
			courseId: file.courseId,
			topicId: file.topicId,
			progressId: file.progressId,
			description: file.description,
			createdAt: file.createdAt,
			updatedAt: file.updatedAt,
		});

		return new FileResource({
			id: created._id.toString(),
			title: file.title,
			filename: created.filename,
			originalName: created.originalName,
			mimeType: created.mimeType,
			sizeInBytes: file.sizeInBytes,
			sizeInMb: file.sizeInMb,
			context: created.context,
			uploaderId: created.uploaderId?.toString(),
			courseId: created.courseId?.toString(),
			topicId: created.topicId?.toString(),
			progressId: created.progressId?.toString(),
			description: created.description,
		});
	}

	async findFilesByCourse(courseId: string): Promise<FileResource[]> {
		const files = await this.fileResourceModel.find({ courseId }).lean();
		return files.map(
			(doc) =>
				new FileResource({
					id: doc._id.toString(),
					filename: doc.filename,
					originalName: doc.originalName,
					mimeType: doc.mimeType,
					sizeInBytes: doc.sizeInBytes,
					sizeInMb: doc.sizeInMb,
					context: doc.context,
					uploaderId: doc.uploaderId?.toString(),
					courseId: doc.courseId?.toString(),
					topicId: doc.topicId?.toString(),
					progressId: doc.progressId?.toString(),
					description: doc.description,
				}),
		);
	}

	async findResourcesByCourse(courseId: string): Promise<FileResource[]> {
		const files = await this.fileResourceModel.find({ courseId, context: 'resource' }).lean();

		return files.map(
			(doc) =>
				new FileResource({
					id: doc._id.toString(),
					title: doc.title,
					description: doc.description,
					filename: doc.filename,
					originalName: doc.originalName,
					mimeType: doc.mimeType,
					sizeInBytes: doc.sizeInBytes,
					sizeInMb: doc.sizeInMb,
					context: doc.context,
					uploaderId: doc.uploaderId?.toString(),
					courseId: doc.courseId?.toString(),
					topicId: doc.topicId?.toString(),
					progressId: doc.progressId?.toString(),
				}),
		);
	}

	async deleteFile(id: string): Promise<void> {
		const result = await this.fileResourceModel.findByIdAndDelete(id);
		if (!result) {
			throw new NotFoundException('Archivo no encontrado');
		}
	}

	async findByFilename(filename: string): Promise<FileResource | null> {
		const doc = await this.fileResourceModel.findOne({ filename }).lean();
		if (!doc) return null;
		return new FileResource({
			id: doc._id.toString(),
			filename: doc.filename,
			originalName: doc.originalName,
			mimeType: doc.mimeType,
			sizeInBytes: doc.sizeInBytes,
			sizeInMb: doc.sizeInMb,
			context: doc.context,
			uploaderId: doc.uploaderId?.toString(),
			courseId: doc.courseId?.toString(),
			topicId: doc.topicId?.toString(),
			progressId: doc.progressId?.toString(),
			description: doc.description,
		});
	}
}
