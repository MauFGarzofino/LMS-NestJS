import { BadRequestException, Controller, Post, UploadedFile, UseFilters, UseInterceptors } from '@nestjs/common';
import { ApiConsumes, ApiBody } from '@nestjs/swagger';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { UploadInterceptor } from '../interceptors/upload.interceptor';
import { MulterExceptionFilter } from 'src/utils/types/filters/multer-exception.filter';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';

@Controller('storage')
export class StorageController {
	@UseFilters(MulterExceptionFilter)
	@Post('upload/tasks')
	// @UseGuards(JwtGuard, /*RolesGuard*/)
	// @Roles('student')
	@UseInterceptors(UploadInterceptor('tasks'))
	@ApiConsumes('multipart/form-data')
	@ApiBody({
		schema: {
			type: 'object',
			properties: {
				file: { type: 'string', format: 'binary' },
			},
		},
	})
	@SwaggerApiResponse({ status: 200, description: 'Tarea subida correctamente' })
	@SwaggerApiResponse({ status: 413, description: 'El archivo excede el tamaño máximo permitido.' })
	@SwaggerApiResponse({ status: 400, description: 'Error al subir el archivo' })
	async uploadTask(@UploadedFile() file: Express.Multer.File) {
		if (!file) {
			throw new BadRequestException('No se recibió ningún archivo válido.');
		}

		const url = `/uploads/tasks/${file.filename}`;
		return new ApiResponse({ url }, 'Tarea subida correctamente');
	}

	@UseFilters(MulterExceptionFilter)
	@Post('upload/resources')
	// @UseGuards(JwtGuard, /*RolesGuard*/)
	// @Roles('teacher', 'admin')
	@UseInterceptors(UploadInterceptor('resources'))
	@ApiConsumes('multipart/form-data')
	@ApiBody({
		schema: {
			type: 'object',
			properties: {
				file: { type: 'string', format: 'binary' },
			},
		},
	})
	@SwaggerApiResponse({ status: 200, description: 'Recurso subido correctamente' })
	@SwaggerApiResponse({ status: 413, description: 'El archivo excede el tamaño máximo permitido.' })
	@SwaggerApiResponse({ status: 400, description: 'Error al subir el archivo' })
	async uploadResource(@UploadedFile() file: Express.Multer.File) {
		if (!file) {
			throw new BadRequestException('No se recibió ningún archivo válido.');
		}
		const url = `/uploads/resources/${file.filename}`;
		return new ApiResponse({ url }, 'Recurso subido correctamente');
	}

	@UseFilters(MulterExceptionFilter)
	@Post('upload/videos')
	// @UseGuards(JwtGuard, /*RolesGuard*/)
	// @Roles('teacher')
	@UseInterceptors(UploadInterceptor('videos'))
	@ApiConsumes('multipart/form-data')
	@ApiBody({
		schema: {
			type: 'object',
			properties: {
				file: { type: 'string', format: 'binary' },
			},
		},
	})
	@SwaggerApiResponse({ status: 200, description: 'Video subido correctamente' })
	@SwaggerApiResponse({ status: 413, description: 'El archivo excede el tamaño máximo permitido.' })
	@SwaggerApiResponse({ status: 400, description: 'Error al subir el archivo' })
	async uploadVideo(@UploadedFile() file: Express.Multer.File) {
		if (!file) {
			throw new BadRequestException('No se recibió ningún archivo válido.');
		}

		const url = `/uploads/videos/${file.filename}`;
		return new ApiResponse({ url }, 'Video subido correctamente');
	}
}
