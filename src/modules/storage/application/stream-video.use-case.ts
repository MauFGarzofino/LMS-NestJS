import { Injectable, NotFoundException } from '@nestjs/common';
import { createReadStream, statSync } from 'fs';
import * as path from 'path';
import { Response } from 'express';

@Injectable()
export class StreamVideoUseCase {
	async execute(filename: string, range: string | undefined, res: Response): Promise<void> {
		if (!range) {
			res.status(416).send('Requires Range header');
			return;
		}

		const filePath = path.join(process.cwd(), 'uploads', 'videos', filename);
		let stat;
		try {
			stat = statSync(filePath);
		} catch {
			throw new NotFoundException('Archivo no encontrado');
		}

		const fileSize = stat.size;
		const CHUNK_SIZE = 10 ** 6; // 1MB por bloque

		const start = parseInt(range.replace(/\D/g, ''), 10);
		const end = Math.min(start + CHUNK_SIZE, fileSize - 1);

		const headers = {
			'Content-Range': `bytes ${start}-${end}/${fileSize}`,
			'Accept-Ranges': 'bytes',
			'Content-Length': end - start + 1,
			'Content-Type': 'video/mp4',
		};

		res.writeHead(206, headers);
		const stream = createReadStream(filePath, { start, end });
		stream.pipe(res);
	}
}
