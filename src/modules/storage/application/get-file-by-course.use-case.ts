import { Inject, Injectable } from '@nestjs/common';
import { FILE_STORAGE_REPOSITORY, FileStorageRepositoryInterface } from '../domain/file-storage-repository.interface';
import { FileResource } from '../domain/file-resource.entity';

@Injectable()
export class GetFilesByCourseUseCase {
	constructor(
		@Inject(FILE_STORAGE_REPOSITORY)
		private readonly repo: FileStorageRepositoryInterface,
	) {}

	async execute(courseId: string): Promise<FileResource[]> {
		return this.repo.findFilesByCourse(courseId);
	}
}
