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
import { ApiConsumes, ApiBody, ApiOperation, ApiParam, ApiProduces, ApiHeader } from '@nestjs/swagger';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { MulterExceptionFilter } from 'src/utils/types/filters/multer-exception.filter';
import { JwtGuard } from 'src/modules/auth/infrastructure/guards/jwt.guard';
import { RequestWithUser } from 'src/utils/types/request-with-user';
import { SaveFileUseCase } from '../../application/save-file.use-case';
import { Response } from 'express';
import { StreamVideoUseCase } from '../../application/stream-video.use-case';
import { CreateFileResourceDto } from '../dtos/create-files.dto';
import { GetFileByFileName } from '../../application/get-file-by-slug.use-case';
import { FilesInterceptor } from '@nestjs/platform-express';
import { UploadSingleInterceptor } from '../interceptors/upload-single.interceptor';

@Controller('')
export class StorageController {
	constructor(
		private readonly saveFileUseCase: SaveFileUseCase,
		private readonly streamVideoUseCase: StreamVideoUseCase,
		private readonly getFileBySlugUseCase: GetFileByFileName,
	) {}

	@UseGuards(JwtGuard)
	@UseFilters(MulterExceptionFilter)
	@ApiConsumes('multipart/form-data')
	@UseInterceptors(UploadSingleInterceptor('resource'))
	@ApiConsumes('multipart/form-data')
	@ApiOperation({ summary: 'Subir recurso de curso (PDF, imágenes, etc.)' })
	@ApiBody({
		schema: {
			type: 'object',
			properties: {
				description: { type: 'string', example: 'Material de apoyo semana 1' },
				file: { type: 'string', format: 'binary' },
			},
			required: ['file'],
		},
	})
	@Post('program/:programAcronym/course/:courseSlug/upload/resources')
	async uploadResource(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@UploadedFile() file: Express.Multer.File,
		@Body() dto: CreateFileResourceDto,
		@Req() req: RequestWithUser,
	): Promise<ApiResponse<{ filename: string }>> {
		if (!file) throw new BadRequestException('No se recibió ningún archivo.');

		const resource = await this.saveFileUseCase.execute({
			file,
			dto,
			programAcronym,
			courseSlug,
			uploaderId: req.user.sub,
		});

		return new ApiResponse({ filename: resource.filename }, 'Recurso subido correctamente');
	}

	@ApiOperation({
		summary: 'Descarga de un archivo mediante el nombre del archivo',
		description: 'Se verifica existencia de progreso en el curso en el caso de rol estudiante',
	})
	@Get('files/:filename')
	@UseGuards(JwtGuard)
	async downloadFile(@Param('filename') filename: string, @Res() res: Response, @Req() req: RequestWithUser) {
		return this.getFileBySlugUseCase.execute(filename, res, req);
	}

	// @UseGuards(JwtGuard)
	@Get('subtopic/:filename')
	@ApiOperation({ summary: 'Reproducir video por streaming' })
	@ApiHeader({
		name: 'Range',
		description: 'Rango de bytes para reproducción (ej: bytes=0-)',
		required: true,
		example: 'bytes=0-',
	})
	@ApiParam({ name: 'filename', required: true, description: 'Nombre del archivo de video' })
	@ApiProduces('video/mp4')
	async streamVideo(@Param('filename') filename: string, @Req() req: RequestWithUser, @Res() res: Response) {
		await this.streamVideoUseCase.execute(filename, req.headers.range, res, req);
	}
}
