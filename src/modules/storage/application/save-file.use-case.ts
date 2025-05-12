import { Inject, Injectable } from '@nestjs/common';
import { FILE_STORAGE_REPOSITORY, FileStorageRepositoryInterface } from '../domain/file-storage-repository.interface';
import { FileResource } from '../domain/file-resource.entity';

@Injectable()
export class SaveFileUseCase {
	constructor(
		@Inject(FILE_STORAGE_REPOSITORY)
		private readonly repo: FileStorageRepositoryInterface,
	) {}

	async execute(file: FileResource): Promise<FileResource> {
		return this.repo.saveFile(file);
	}
}
