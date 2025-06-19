import { BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

export function UploadSingleInterceptor(contextFolder: 'subtopic' | 'resource' | 'task') {
	const allowedMimeTypes = {
		subtopic: ['video/mp4', 'video/webm', 'video/ogg', 'application/pdf', 'image/jpeg', 'video/x-matroska'],
		resource: ['application/pdf', 'application/vnd.ms-powerpoint', 'image/png', 'image/jpeg'],
		task: ['application/pdf', 'video/mp4', 'image/png', 'image/jpeg'],
	};

	const sizeLimits = {
		subtopic: 100 * 1024 * 1024 * 1024, // 1000 MB
		resources: 20 * 1024 * 1024, // 20 MB
		tasks: 10 * 1024 * 1024, // 10 MB
	};

	return FileInterceptor('file', {
		storage: diskStorage({
			destination: `./uploads/${contextFolder}`,
			filename: (req, file, cb) => {
				const timestamp = Date.now();
				const randomSuffix = Math.floor(Math.random() * 10000);
				const extension = extname(file.originalname);
				cb(null, `${timestamp}-${randomSuffix}${extension}`);
			},
		}),
		fileFilter: (req, file, cb) => {
			if (!allowedMimeTypes[contextFolder].includes(file.mimetype)) {
				return cb(new BadRequestException('Tipo de archivo no permitido'), false);
			}
			cb(null, true);
		},
		limits: {
			fileSize: sizeLimits[contextFolder],
		},
	});
}
