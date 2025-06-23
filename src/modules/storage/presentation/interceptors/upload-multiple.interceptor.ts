import { BadRequestException } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

export function UploadMultipleInterceptor(contextFolder) {
	const allowedMimeTypes = {
		resource: ['application/pdf', 'application/vnd.ms-powerpoint', 'image/png', 'image/jpeg'],
		task: ['application/pdf', 'video/mp4', 'image/png', 'image/jpeg'],
	};

	const sizeLimits = {
		subtopic: 100 * 1024 * 1024,
		resource: 20 * 1024 * 1024,
		task: 10 * 1024 * 1024,
	};

	return FilesInterceptor('files', 10, {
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
				return cb(new BadRequestException(`El tipo de archivo '${file.mimetype}' no está permitido'`), false);
			}
			cb(null, true);
		},
		limits: {
			fileSize: sizeLimits[contextFolder],
		},
	});
}
