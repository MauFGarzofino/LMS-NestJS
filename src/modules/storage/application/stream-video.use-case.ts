import { BadRequestException, ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { createReadStream, statSync } from 'fs';
import * as path from 'path';
import { Response } from 'express';
import {
	PROGRESS_REPOSITORY,
	ProgressRepositoryInterface,
} from 'src/modules/progress/domain/interfaces/progress-repository';
import { RequestWithUser } from 'src/utils/types/request-with-user';
import { FILE_STORAGE_REPOSITORY, FileStorageRepositoryInterface } from '../domain/file-storage-repository.interface';

@Injectable()
export class StreamVideoUseCase {
	constructor(
		@Inject(FILE_STORAGE_REPOSITORY)
		private readonly fileRepo: FileStorageRepositoryInterface,

		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressRepositoryInterface,
	) {}

	async execute(filename: string, range: string | undefined, res: Response, req: RequestWithUser): Promise<void> {
		if (!range) {
			res.status(416).send('Se requiere el encabezado Range');
			return;
		}

		const file = await this.fileRepo.findByFilename(filename);
		if (!file) throw new NotFoundException('Archivo no encontrado');

		if (!file.mimeType.startsWith('video/')) {
			throw new BadRequestException('Este archivo no es un video');
		}

		// // Validar acceso si es estudiante
		// if (req.user.roles?.includes('student')) {
		// 	if (!file.courseId) throw new ForbiddenException('Archivo sin vínculo a un curso');

		// 	const progress = await this.progressRepo.getProgressByUserAndCourse(req.user.sub, file.courseId);
		// 	if (!progress) throw new ForbiddenException('No tiene acceso a este video');
		// }

		const filePath = path.join(process.cwd(), 'uploads', file.context, file.filename);

		let stat;
		try {
			stat = statSync(filePath);
		} catch {
			throw new NotFoundException('Archivo no encontrado en disco');
		}

		const fileSize = stat.size;
		const CHUNK_SIZE = 10 ** 6;
		const start = parseInt(range.replace(/\D/g, ''), 10);
		const end = Math.min(start + CHUNK_SIZE, fileSize - 1);

		const headers = {
			'Content-Range': `bytes ${start}-${end}/${fileSize}`,
			'Accept-Ranges': 'bytes',
			'Content-Length': end - start + 1,
			'Content-Type': file.mimeType, // flexible por si en el futuro hay .webm, .ogg
		};

		res.writeHead(206, headers);
		createReadStream(filePath, { start, end }).pipe(res);
	}
}
