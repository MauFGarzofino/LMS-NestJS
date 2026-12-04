import { BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { randomUUID } from 'crypto';

export function UploadSingleImageInterceptor(contextFolder: 'course-image' | 'profile' | 'faculty-shield' | 'program-header') {
	const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];
	const maxSize = 10 * 1024 * 1024; // 10 MB

	return FileInterceptor('file', {
		storage: diskStorage({
			destination: `./uploads/${contextFolder}`,
			filename: (_, file, cb) => {
				const timestamp = Date.now();
				const randomSuffix = Math.floor(Math.random() * 10000);
				const extension = extname(file.originalname);
				cb(null, `${timestamp}-${randomSuffix}${extension}`);
			},
		}),
		fileFilter: (_, file, cb) => {
			if (!allowedMimeTypes.includes(file.mimetype)) {
				return cb(
					new BadRequestException(`Formato de imagen no permitido. Solo se permiten: ${allowedMimeTypes.join(', ')}`),
					false,
				);
			}
			cb(null, true);
		},
		limits: {
			fileSize: maxSize,
		},
	});
}
