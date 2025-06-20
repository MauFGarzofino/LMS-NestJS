import {
	Body,
	Controller,
	Delete,
	Get,
	InternalServerErrorException,
	Param,
	Patch,
	Post,
	Req,
	UploadedFile,
	UseFilters,
	UseGuards,
	UseInterceptors,
} from '@nestjs/common';
import { AddSubtopicUseCase } from '../../application/use-cases/subtopic/add-subtopic.use-case';
import { ApiBody, ApiConsumes, ApiOperation, getSchemaPath, ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { CreateSubtopicDto } from '../dtos/subtopic/create-subtopic.dto';
import { GetSubtopicDto } from '../dtos/subtopic/get-subtopic.dto';
import { mapToGetSubtopicDto } from '../mappers/map-to-get-subtopic-dto.mapper';
import { UpdateSubtopicUseCase } from '../../application/use-cases/subtopic/update-subtopic.use-case';
import { UpdateSubtopicDto } from '../dtos/subtopic/update-suptopic.dto';
import { RemoveSubtopicUseCase } from '../../application/use-cases/subtopic/remote-subtopic.use-case';
import { GetSubtopicsUseCase } from '../../application/use-cases/subtopic/get-subtopic.use-case';
import { JwtGuard } from 'src/modules/auth/infrastructure/guards/jwt.guard';
import { RequestWithUser } from 'src/utils/types/request-with-user';
import { MulterExceptionFilter } from 'src/utils/types/filters/multer-exception.filter';
import { UploadSingleInterceptor } from 'src/modules/storage/presentation/interceptors/upload-single.interceptor';

@Controller('')
export class SubtopicController {
	constructor(
		private readonly addSubtopicUseCase: AddSubtopicUseCase,
		private readonly updateSubtopicUseCase: UpdateSubtopicUseCase,
		private readonly removeSubtopicUseCase: RemoveSubtopicUseCase,
		private readonly getSubtopicsUseCase: GetSubtopicsUseCase,
	) {}

	@ApiOperation({ summary: 'Listar todos los tópicos de una unidad' })
	@UseGuards(JwtGuard)
	@UseFilters(MulterExceptionFilter)
	@UseInterceptors(UploadSingleInterceptor('subtopic'))
	@ApiConsumes('multipart/form-data')
	@SwaggerApiResponse({
		status: 200,
		description: 'Lista de tópicos obtenida correctamente',
	})
	@Get('/program/:programAcronym/courses/:courseSlug/units/:unitSlug/topics/:topicSlug/subtopics')
	async getSubTopics(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Param('unitSlug') unitSlug: string,
		@Param('topicSlug') topicSlug: string,
	): Promise<ApiResponse<GetSubtopicDto[]>> {
		const subtopics = await this.getSubtopicsUseCase.execute({
			programAcronym,
			courseSlug,
			unitSlug,
			topicSlug,
		});

		return new ApiResponse(
			subtopics.map((t) => mapToGetSubtopicDto(t)),
			'Subtópicos obtenidos correctamente',
		);
	}

	@ApiOperation({ summary: 'Agregar un subtópico a un tópico' })
	@SwaggerApiResponse({
		status: 201,
		description: 'Subtópico agregado correctamente',
	})
	@ApiConsumes('multipart/form-data')
	@UseGuards(JwtGuard)
	@UseInterceptors(UploadSingleInterceptor('subtopic'))
	@Post('/program/:programAcronym/courses/:courseSlug/units/:unitSlug/topics/:topicSlug/subtopics')
	async addSubtopic(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Param('unitSlug') unitSlug: string,
		@Param('topicSlug') topicSlug: string,
		@Body() dto: CreateSubtopicDto,
		@Req() req: RequestWithUser,
		@UploadedFile() file?: Express.Multer.File,
	): Promise<ApiResponse<GetSubtopicDto>> {
		console.log('Content-Type:', req.headers['content-type']);
		console.log(dto.quiz);
		const subtopic = await this.addSubtopicUseCase.execute({
			programAcronym,
			courseSlug,
			unitSlug,
			topicSlug,
			dto,
			file,
			uploaderId: req.user.sub,
		});

		return new ApiResponse(mapToGetSubtopicDto(subtopic), 'Subtópico agregado correctamente');
	}

	@Patch('/program/:programAcronym/courses/:courseSlug/units/:unitSlug/topics/:topicSlug/subtopics/:subtopicSlug')
	@ApiOperation({ summary: 'Actualizar un subtópico existente por slug' })
	@ApiConsumes('multipart/form-data')
	@UseGuards(JwtGuard)
	@UseInterceptors(UploadSingleInterceptor('subtopic'))
	async updateSubtopic(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Param('unitSlug') unitSlug: string,
		@Param('topicSlug') topicSlug: string,
		@Param('subtopicSlug') subtopicSlug: string,
		@UploadedFile() file: Express.Multer.File,
		@Body() dto: UpdateSubtopicDto,
		@Req() req: RequestWithUser,
	): Promise<ApiResponse<GetSubtopicDto>> {
		const subtopic = await this.updateSubtopicUseCase.execute({
			programAcronym,
			courseSlug,
			unitSlug,
			topicSlug,
			subtopicSlug,
			dto,
			file,
			uploaderId: req.user.sub,
		});

		return new ApiResponse(mapToGetSubtopicDto(subtopic), 'Subtópico actualizado correctamente');
	}

	@ApiOperation({ summary: 'Eliminar un tópico de una unidad' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Tópico eliminado correctamente',
	})
	@Delete('/program/:programAcronym/courses/:courseSlug/units/:unitSlug/topics/:topicSlug/subtopics/:subtopicSlug')
	async removeTopic(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Param('unitSlug') unitSlug: string,
		@Param('topicSlug') topicSlug: string,
		@Param('subtopicSlug') subtopicSlug: string,
	): Promise<ApiResponse<string>> {
		await this.removeSubtopicUseCase.execute({
			programAcronym,
			courseSlug,
			unitSlug,
			topicSlug,
			subtopicSlug,
		});

		return new ApiResponse('OK', 'Subtópico eliminado correctamente');
	}
}
