import {
	BadRequestException,
	Body,
	Controller,
	Get,
	Param,
	Post,
	Req,
	Res,
	UploadedFile,
	UseFilters,
	UseGuards,
	UseInterceptors,
} from '@nestjs/common';
import { ApiConsumes, ApiBody, ApiOperation, ApiParam, ApiProduces } from '@nestjs/swagger';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { UploadInterceptor } from '../interceptors/upload.interceptor';
import { MulterExceptionFilter } from 'src/utils/types/filters/multer-exception.filter';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';
import { JwtGuard } from 'src/modules/auth/infrastructure/guards/jwt.guard';
import { RequestWithUser } from 'src/utils/types/request-with-user';
import { SaveFileUseCase } from '../../application/save-file.use-case';
import { FileResource } from '../../domain/file-resource.entity';
import { Request, Response } from 'express';
import { StreamVideoUseCase } from '../../application/stream-video.use-case';

@Controller('storage')
export class StorageController {
	constructor(
		private readonly saveFileUseCase: SaveFileUseCase,
		private readonly streamVideoUseCase: StreamVideoUseCase,
	) {}

	@UseGuards(JwtGuard)
	@UseFilters(MulterExceptionFilter)
	@Post('upload/tasks')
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
	async uploadTask(
		@UploadedFile() file: Express.Multer.File,
		@Req() req: RequestWithUser,
	): Promise<ApiResponse<{ url: string }>> {
		if (!file) throw new BadRequestException('No se recibió ningún archivo válido.');

		const entity = new FileResource({
			url: `/uploads/tasks/${file.filename}`,
			originalName: file.originalname,
			mimeType: file.mimetype,
			size: file.size,
			context: 'task',
			uploaderId: req.user.sub,
		});

		const saved = await this.saveFileUseCase.execute(entity);
		return new ApiResponse({ url: saved.url }, 'Tarea subida correctamente');
	}

	@UseGuards(JwtGuard)
	@UseFilters(MulterExceptionFilter)
	@Post('upload/resources')
	@UseInterceptors(UploadInterceptor('resources'))
	@ApiConsumes('multipart/form-data')
	@ApiOperation({ summary: 'Subir recurso de curso (PDF, imágenes, etc.)' })
	@ApiBody({
		schema: {
			type: 'object',
			properties: {
				courseId: { type: 'string', example: 'abc123' },
				description: { type: 'string', example: 'Material de apoyo semana 1' },
				file: { type: 'string', format: 'binary' },
			},
			required: ['file', 'courseId'],
		},
	})
	@SwaggerApiResponse({ status: 200, description: 'Recurso subido correctamente' })
	@SwaggerApiResponse({ status: 413, description: 'El archivo excede el tamaño máximo permitido.' })
	@SwaggerApiResponse({ status: 400, description: 'Error al subir el archivo' })
	async uploadResource(
		@UploadedFile() file: Express.Multer.File,
		@Body('courseId') courseId: string,
		@Body('description') description: string,
		@Req() req: RequestWithUser,
	): Promise<ApiResponse<{ url: string }>> {
		if (!file) throw new BadRequestException('No se recibió ningún archivo.');
		if (!courseId) throw new BadRequestException('Debe proporcionar el ID del curso.');

		const fileEntity = new FileResource({
			url: `/uploads/resources/${file.filename}`,
			originalName: file.originalname,
			mimeType: file.mimetype,
			size: file.size,
			context: 'resource',
			uploaderId: req.user.sub,
			courseId,
			description,
		});

		const resource = await this.saveFileUseCase.execute(fileEntity);
		return new ApiResponse({ url: resource.url }, 'Recurso subido correctamente');
	}

	@UseGuards(JwtGuard)
	@UseFilters(MulterExceptionFilter)
	@Post('upload/videos')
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
	async uploadVideo(
		@UploadedFile() file: Express.Multer.File,
		@Req() req: RequestWithUser,
	): Promise<ApiResponse<{ url: string }>> {
		if (!file) throw new BadRequestException('No se recibió ningún archivo válido.');

		const entity = new FileResource({
			url: `/uploads/videos/${file.filename}`,
			originalName: file.originalname,
			mimeType: file.mimetype,
			size: file.size,
			context: 'video',
			uploaderId: req.user.sub,
		});

		const saved = await this.saveFileUseCase.execute(entity);
		return new ApiResponse({ url: saved.url }, 'Video subido correctamente');
	}

	@UseGuards(JwtGuard)
	@Get('videos/:filename')
	@ApiOperation({ summary: 'Reproducir video por streaming' })
	@ApiParam({ name: 'filename', required: true, description: 'Nombre del archivo de video (ej. video.mp4)' })
	@ApiProduces('video/mp4')
	async streamVideo(@Param('filename') filename: string, @Req() req: Request, @Res() res: Response) {
		await this.streamVideoUseCase.execute(filename, req.headers.range, res);
	}
}
