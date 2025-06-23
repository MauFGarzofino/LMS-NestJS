import { BadRequestException, ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FILE_STORAGE_REPOSITORY, FileStorageRepositoryInterface } from '../domain/file-storage-repository.interface';
import { Response } from 'express';
import { join } from 'path';
import * as fs from 'fs';
import { RequestWithUser } from 'src/utils/types/request-with-user';
import {
	PROGRESS_REPOSITORY,
	ProgressRepositoryInterface,
} from 'src/modules/progress/domain/interfaces/progress-repository';

@Injectable()
export class GetFileByFileName {
	constructor(
		@Inject(FILE_STORAGE_REPOSITORY)
		private readonly repo: FileStorageRepositoryInterface,

		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressRepositoryInterface,
	) {}
	async execute(filename: string, res: Response, req: RequestWithUser) {
		const file = await this.repo.findByFilename(filename);
		if (!file) throw new NotFoundException('Archivo no encontrado');

		const isStudent = req.user.roles?.includes('student');

		if (isStudent) {
			if (!file.courseId) {
				throw new ForbiddenException('Este recurso no está vinculado a ningún curso.');
			}

			const progress = await this.progressRepo.getProgressByUserAndCourse(req.user.sub, file.courseId);
			if (!progress) {
				throw new ForbiddenException('No tiene acceso a este recurso');
			}
		}

		// Evitar descarga directa de videos
		if (file.mimeType.startsWith('video/')) {
			throw new BadRequestException('Este recurso debe visualizarse por streaming, no por descarga directa.');
		}

		const filePath = join(process.cwd(), 'uploads', file.context, file.filename);

		if (!fs.existsSync(filePath)) {
			throw new NotFoundException('Archivo no encontrado en disco');
		}

		return res.download(filePath, file.originalName);
	}
}
