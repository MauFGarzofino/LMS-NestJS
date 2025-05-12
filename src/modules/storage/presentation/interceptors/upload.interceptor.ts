import { BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { basename } from 'path';

export function UploadInterceptor(contextFolder: 'videos' | 'resources' | 'tasks') {
	const allowedMimeTypes = {
		videos: ['video/mp4', 'video/webm', 'video/ogg', 'video/x-matroska'],
		resources: ['application/pdf', 'application/vnd.ms-powerpoint', 'image/png', 'image/jpeg'],
		tasks: ['application/pdf', 'video/mp4', 'image/png', 'image/jpeg'],
	};

	const sizeLimits = {
		videos: 100 * 1024 * 1024, // 100 MB
		resources: 20 * 1024 * 1024, // 20 MB
		tasks: 10 * 1024 * 1024, // 10 MB
	};

	return FileInterceptor('file', {
		storage: diskStorage({
			destination: `./uploads/${contextFolder}`,
			filename: (req, file, cb) => {
				const timestamp = Date.now();
				const safeName = basename(file.originalname).replace(/[^\w.\-]/g, '_');
				cb(null, `${timestamp}-${safeName}`);
			},
		}),
		fileFilter: (req, file, cb) => {
			if (!allowedMimeTypes[contextFolder].includes(file.mimetype)) {
				console.log('MIME type not allowed:', file.mimetype);
				return cb(new BadRequestException('Tipo de archivo no permitido'), false);
			}
			cb(null, true);
		},
		limits: {
			fileSize: sizeLimits[contextFolder],
		},
	});
}
