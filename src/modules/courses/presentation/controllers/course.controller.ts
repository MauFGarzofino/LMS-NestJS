import {
	Body,
	Controller,
	Delete,
	Get,
	HttpStatus,
	Param,
	Patch,
	Post,
	Query,
	Req,
} from '@nestjs/common';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { CreateCourseUseCase } from '../../application/use-cases/course/create-course.use-case';
import { CreateCourseDto } from '../dtos/course/create-course.dto';
import { GetCourseDto } from '../dtos/course/get-course.dto';
import { mapToGetCourseDto } from '../mappers/course.mapper';
import { FindAllCoursesUseCase } from '../../application/use-cases/course/find-all-courses.use-case';
import { FindCourseByIdUseCase } from '../../application/use-cases/course/find-course-by-id.use-case';
import { PaginationQueryDto } from 'src/utils/dtos/pagination-query.dto';
import { PaginatedApiResponse } from 'src/utils/dtos/pagination-response.dto';
import { buildPaginationInfo } from 'src/utils/build-pagination-info';
import { UpdateCourseDto } from '../dtos/course/update-course.dto';
import { UpdateCourseUseCase } from '../../application/use-cases/course/update-course.use-case';
import { SoftDeleteCourseUseCase } from '../../application/use-cases/course/soft-delete-course.use-case';
import { FindCoursesByMajorUseCase } from '../../application/use-cases/course/find-courses-by-major.use-case';
import { PublicCourseDto } from '../dtos/course/public-course.dto';
import { mapToPublicCourseDto } from '../mappers/public-course.mapper';
import { CreateUnitDto } from '../dtos/unit/create-unit.dto';
import { AddUnitUseCase } from '../../application/use-cases/unit/add-unit.use-case';
import { UpdateUnitUseCase } from '../../application/use-cases/unit/update-unit.use-case';
import { RemoveUnitUseCase } from '../../application/use-cases/unit/remove-unit.use-case';
import { UpdateUnitDto } from '../dtos/unit/update-unit.dto';
import {
	CreateDownloadTopicDto,
	CreateQuizTopicDto,
	CreateTextTopicDto,
	CreateTopicDto,
	CreateVideoTopicDto,
} from '../dtos/topic/create-topic.dto';
import { UpdateTopicDto } from '../dtos/topic/updated-topic.dto';
import { AddTopicUseCase } from '../../application/use-cases/topic/add-topic.use-case';
import { RemoveTopicUseCase } from '../../application/use-cases/topic/remove-topic.use-case';
import { UpdateTopicUseCase } from '../../application/use-cases/topic/update-topic.use-case';
import { GetFilteredPublicCourseUseCase } from '../../application/use-cases/course/get-filtered-public-course.use-case';
import { FindPublicCoursesFilterDto } from '../dtos/course/find-public-courses-filter.dto';
import {
	ApiOperation,
	ApiBody,
	ApiParam,
	ApiExtraModels,
	getSchemaPath,
} from '@nestjs/swagger';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';

@Controller('courses')
export class CourseController {
	constructor(
		private readonly findAllCoursesUseCase: FindAllCoursesUseCase,
		private readonly findByIdUseCase: FindCourseByIdUseCase,
		private readonly createCourseUseCase: CreateCourseUseCase,
		private readonly updateCourseUseCase: UpdateCourseUseCase,
		private readonly softDeleteCourseUseCase: SoftDeleteCourseUseCase,
		private readonly findCoursesByMajorUseCase: FindCoursesByMajorUseCase,
		private readonly addUnitUseCase: AddUnitUseCase,
		private readonly updateUnitUseCase: UpdateUnitUseCase,
		private readonly removeUnitUseCase: RemoveUnitUseCase,
		private readonly addTopicUseCase: AddTopicUseCase,
		private readonly updateTopicUseCase: UpdateTopicUseCase,
		private readonly removeTopicUseCase: RemoveTopicUseCase,
		private readonly getFilteredPublicCoursesUseCase: GetFilteredPublicCourseUseCase,
	) {}

	@ApiOperation({ summary: 'Listar todos los cursos con paginación' })
	@SwaggerApiResponse({ status: 401, description: 'No autenticado' })
	@Get()
	async findAll(
		@Query() pagination: PaginationQueryDto,
		@Req() request: Request,
	): Promise<PaginatedApiResponse<GetCourseDto>> {
		const page = pagination.page ?? 1;
		const limit = pagination.limit ?? 5;

		const { results, totalCount } = await this.findAllCoursesUseCase.execute({
			page,
			limit,
		});

		const baseUrl = `${request.url}`;
		const info = buildPaginationInfo(page, limit, totalCount, baseUrl);

		const message =
			results.length === 0
				? 'No results for this page'
				: 'Courses fetched successfully';

		return new PaginatedApiResponse({
			results: results.map(mapToGetCourseDto),
			info,
			message,
		});
	}

	@ApiOperation({ summary: 'Obtener cursos públicos filtrados' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Lista de cursos obtenida exitosamente',
	})
	@Get('public')
	async getFilteredCourses(
		@Query() filters: FindPublicCoursesFilterDto,
		@Req() request: Request,
	): Promise<PaginatedApiResponse<PublicCourseDto>> {
		const page = filters.page ?? 1;
		const limit = filters.limit ?? 6;

		const { results, totalCount } =
			await this.getFilteredPublicCoursesUseCase.execute(filters);

		const baseUrl = `${request.url}`;
		const info = buildPaginationInfo(page, limit, totalCount, baseUrl);

		const message =
			results.length === 0
				? 'No hay cursos para esta página'
				: 'Cursos cargados correctamente';

		return new PaginatedApiResponse({
			results: results.map(mapToPublicCourseDto),
			info,
			message,
		});
	}

	@SwaggerApiResponse({
		status: 200,
		description: 'Curso encontrado correctamente',
	})
	@SwaggerApiResponse({ status: 404, description: 'Curso no encontrado' })
	@ApiOperation({ summary: 'Obtener un curso mediante su Id' })
	@ApiParam({ name: 'id', type: String, description: 'ID del curso' })
	@Get(':id')
	async findById(@Param('id') id: string): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.findByIdUseCase.execute(id);
		const responseDto = mapToGetCourseDto(course);

		return new ApiResponse(
			responseDto,
			'Course fetched successfully',
			HttpStatus.OK,
		);
	}

	@SwaggerApiResponse({
		status: 200,
		description: 'Curso encontrado correctamente',
	})
	@SwaggerApiResponse({ status: 404, description: 'Curso no encontrado' })
	@ApiOperation({ summary: 'Obtener un curso mediante el ID de carrera' })
	@ApiParam({ name: 'id', type: String, description: 'ID de la carrera' })
	@Get('major/:id')
	async findByMajor(
		@Param('id') majorId: string,
	): Promise<ApiResponse<GetCourseDto[]>> {
		const courses = await this.findCoursesByMajorUseCase.execute(majorId);

		return new ApiResponse(
			courses.map(mapToGetCourseDto),
			'Cursos de la carrera recuperados',
		);
	}

	@ApiOperation({ summary: 'Crear un curso' })
	@SwaggerApiResponse({ status: 201, description: 'Curso creado' })
	@SwaggerApiResponse({ status: 401, description: 'Credenciales inválidas' })
	@ApiBody({ type: CreateCourseDto })
	@Post()
	async create(
		@Body() dto: CreateCourseDto,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.createCourseUseCase.execute(dto);
		const responseDto = mapToGetCourseDto(course);

		return new ApiResponse(
			responseDto,
			'Curso creado correctamente',
			HttpStatus.CREATED,
		);
	}

	@ApiOperation({ summary: 'Actualizar curso por ID' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Curso actualizado correctamente',
	})
	@ApiParam({ name: 'id', type: String })
	@ApiBody({ type: UpdateCourseDto })
	@Patch(':id')
	async update(
		@Param('id') id: string,
		@Body() dto: UpdateCourseDto,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.updateCourseUseCase.execute(id, dto);
		return new ApiResponse(mapToGetCourseDto(course), 'Curso actualizado');
	}

	@ApiOperation({ summary: 'Desactivar curso (soft delete)' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Curso desactivado correctamente',
	})
	@ApiParam({ name: 'id', type: String })
	@Delete(':id')
	async softDelete(
		@Param('id') id: string,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.softDeleteCourseUseCase.execute(id);
		return new ApiResponse(mapToGetCourseDto(course), 'Curso desactivado');
	}

	@ApiOperation({ summary: 'Agregar una nueva unidad a un curso' })
	@SwaggerApiResponse({
		status: 201,
		description: 'Unidad agregada correctamente',
	})
	@ApiParam({ name: 'courseId', type: String })
	@ApiBody({ type: CreateUnitDto })
	@Post(':courseId/units')
	async addUnit(
		@Param('courseId') courseId: string,
		@Body() dto: CreateUnitDto,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.addUnitUseCase.execute(courseId, dto);
		const responseDto = mapToGetCourseDto(course);

		return new ApiResponse(
			responseDto,
			'Unidad agregada correctamente',
			HttpStatus.CREATED,
		);
	}

	@ApiOperation({ summary: 'Actualizar una unidad de un curso' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Unidad actualizada correctamente',
	})
	@ApiParam({ name: 'courseId', type: String })
	@ApiParam({ name: 'unitId', type: String })
	@ApiBody({ type: UpdateUnitDto })
	@Patch(':courseId/units/:unitId')
	async updateUnit(
		@Param('courseId') courseId: string,
		@Param('unitId') unitId: string,
		@Body() dto: UpdateUnitDto,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.updateUnitUseCase.execute(courseId, unitId, dto);
		const responseDto = mapToGetCourseDto(course);

		return new ApiResponse(
			responseDto,
			'Unidad actualizada correctamente',
			HttpStatus.OK,
		);
	}

	@ApiOperation({ summary: 'Eliminar una unidad de un curso' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Unidad eliminada correctamente',
	})
	@ApiParam({ name: 'courseId', type: String })
	@ApiParam({ name: 'unitId', type: String })
	@Delete(':courseId/units/:unitId')
	async removeUnit(
		@Param('courseId') courseId: string,
		@Param('unitId') unitId: string,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.removeUnitUseCase.execute(courseId, unitId);
		const responseDto = mapToGetCourseDto(course);

		return new ApiResponse(
			responseDto,
			'Unidad eliminada correctamente',
			HttpStatus.OK,
		);
	}

	@ApiOperation({ summary: 'Agregar un nuevo tópico a una unidad' })
	@SwaggerApiResponse({
		status: 201,
		description: 'Tópico agregado correctamente',
	})
	@ApiParam({ name: 'courseId', type: String })
	@ApiParam({ name: 'unitId', type: String })
	@ApiExtraModels(
		CreateTextTopicDto,
		CreateVideoTopicDto,
		CreateDownloadTopicDto,
		CreateQuizTopicDto,
	)
	@ApiBody({
		schema: {
			oneOf: [
				{ $ref: getSchemaPath(CreateTextTopicDto) },
				{ $ref: getSchemaPath(CreateVideoTopicDto) },
				{ $ref: getSchemaPath(CreateDownloadTopicDto) },
				{ $ref: getSchemaPath(CreateQuizTopicDto) },
			],
		},
		examples: {
			text: {
				summary: 'Tópico tipo texto',
				value: {
					title: 'Definición de algoritmo',
					type: 'texto',
					completionType: 'automatic',
					content: 'Un algoritmo es una secuencia de pasos...',
				},
			},
			video: {
				summary: 'Tópico tipo video',
				value: {
					title: 'Video introductorio',
					type: 'video',
					completionType: 'automatic',
					videoUrl: 'https://youtube.com/watch?v=abc123',
				},
			},
			quiz: {
				summary: 'Tópico tipo quiz',
				value: {
					title: 'Prueba de comprensión',
					type: 'quiz',
					completionType: 'quiz',
					questions: [
						{
							questionText: '¿Qué es un algoritmo?',
							options: [
								{ text: 'Una lista de ingredientes', isCorrect: false },
								{ text: 'Conjunto de pasos', isCorrect: true },
							],
						},
					],
				},
			},
		},
	})
	@Post(':courseId/units/:unitId/topics')
	async addTopic(
		@Param('courseId') courseId: string,
		@Param('unitId') unitId: string,
		@Body() dto: CreateTopicDto,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.addTopicUseCase.execute(courseId, unitId, dto);
		return new ApiResponse(
			mapToGetCourseDto(course),
			'Tópico agregado correctamente',
		);
	}

	@ApiOperation({ summary: 'Actualizar un tópico de una unidad' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Tópico actualizado correctamente',
	})
	@ApiParam({ name: 'courseId', type: String })
	@ApiParam({ name: 'unitId', type: String })
	@ApiParam({ name: 'topicId', type: String })
	@ApiBody({ type: UpdateTopicDto })
	@Patch(':courseId/units/:unitId/topics/:topicId')
	async updateTopic(
		@Param('courseId') courseId: string,
		@Param('unitId') unitId: string,
		@Param('topicId') topicId: string,
		@Body() dto: UpdateTopicDto,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.updateTopicUseCase.execute(
			courseId,
			unitId,
			topicId,
			dto,
		);
		return new ApiResponse(
			mapToGetCourseDto(course),
			'Tópico actualizado correctamente',
		);
	}

	@ApiOperation({ summary: 'Eliminar un tópico de una unidad' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Tópico eliminado correctamente',
	})
	@ApiParam({ name: 'courseId', type: String })
	@ApiParam({ name: 'unitId', type: String })
	@ApiParam({ name: 'topicId', type: String })
	@Delete(':courseId/units/:unitId/topics/:topicId')
	async removeTopic(
		@Param('courseId') courseId: string,
		@Param('unitId') unitId: string,
		@Param('topicId') topicId: string,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.removeTopicUseCase.execute(
			courseId,
			unitId,
			topicId,
		);
		return new ApiResponse(
			mapToGetCourseDto(course),
			'Tópico eliminado correctamente',
		);
	}
}
