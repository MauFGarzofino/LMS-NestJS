import { BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

export function UploadSingleInterceptor(contextFolder: 'subtopic') {
	const allowedMimeTypesPerType = {
		video: ['video/mp4', 'video/webm', 'video/ogg', 'video/x-matroska'],
		download: [
			'application/pdf',
			'application/vnd.ms-powerpoint',
			'image/jpeg',
			'image/png',
			'video/mp4',
			'video/x-matroska',
		],
	};

	const sizeLimitsPerType = {
		video: 100 * 1024 * 1024, // 100 MB
		download: 20 * 1024 * 1024, // 20 MB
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
			const type = req.body.type || req.body.completionType;

			if (!type) {
				return cb(new BadRequestException('Tipo de subtópico no especificado'), false);
			}

			if (!allowedMimeTypesPerType[type]) {
				return cb(new BadRequestException(`Subtópico de tipo '${type}' no debe incluir un archivo.`), false);
			}

			if (!allowedMimeTypesPerType[type].includes(file.mimetype)) {
				return cb(
					new BadRequestException(
						`El tipo de archivo '${file.mimetype}' no es válido para subtópico de tipo '${type}'`,
					),
					false,
				);
			}

			cb(null, true);
		},
		limits: {
			fileSize: Math.max(...Object.values(sizeLimitsPerType)),
		},
	});
}
