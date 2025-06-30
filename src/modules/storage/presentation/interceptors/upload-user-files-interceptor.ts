import { BadRequestException } from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

export function UploadUserFilesInterceptor() {
	const allowedMimeTypes = {
		photoUrl: ['image/jpeg', 'image/png', 'image/webp'],
		highSchoolDiplomaUrl: ['image/jpeg', 'image/png', 'image/webp'],
	};

	return FileFieldsInterceptor(
		[
			{ name: 'photoUrl', maxCount: 1 },
			{ name: 'highSchoolDiplomaUrl', maxCount: 1 },
		],
		{
			storage: diskStorage({
				destination: (req, file, cb) => {
					if (file.fieldname === 'photoUrl') {
						cb(null, './uploads/photo-image');
					} else if (file.fieldname === 'highSchoolDiplomaUrl') {
						cb(null, './uploads/highSchoolDiploma-image');
					} else {
						cb(new BadRequestException(`Campo no permitido: ${file.fieldname}`), '');
					}
				},
				filename: (_, file, cb) => {
					const timestamp = Date.now();
					const randomSuffix = Math.floor(Math.random() * 10000);
					const extension = extname(file.originalname);
					cb(null, `${timestamp}-${randomSuffix}${extension}`);
				},
			}),
			fileFilter: (_, file, cb) => {
				const types = allowedMimeTypes[file.fieldname];
				if (!types || !types.includes(file.mimetype)) {
					return cb(
						new BadRequestException(
							`Tipo de archivo no permitido para '${file.fieldname}'. Tipos permitidos: ${types?.join(', ')}`,
						),
						false,
					);
				}
				cb(null, true);
			},
			limits: {
				fileSize: 20 * 1024 * 1024, // hasta 20 MB por archivo
			},
		},
	);
}
