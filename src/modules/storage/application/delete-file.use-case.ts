import { Injectable, Inject } from "@nestjs/common";
import { FILE_STORAGE_REPOSITORY, FileStorageRepositoryInterface } from "../domain/file-storage-repository.interface";

@Injectable()
export class DeleteFileUseCase {
	constructor(
		@Inject(FILE_STORAGE_REPOSITORY)
		private readonly repo: FileStorageRepositoryInterface,
	) {}

	async execute(id: string): Promise<void> {
        // validar acceso y existencia del archivo
        return this.repo.deleteFile(id);
	}
}
