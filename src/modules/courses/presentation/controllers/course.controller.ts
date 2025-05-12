import { Body, Controller, Delete, Get, HttpStatus, Param, Patch, Post, Query, Req } from '@nestjs/common';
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
import { GetFilteredPublicCourseUseCase } from '../../application/use-cases/course/get-filtered-public-course.use-case';
import { FindPublicCoursesFilterDto } from '../dtos/course/find-public-courses-filter.dto';
import { ApiOperation, ApiBody, ApiParam } from '@nestjs/swagger';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';
import { GetFilesByCourseUseCase } from 'src/modules/storage/application/get-file-by-course.use-case';
import { FileResource } from 'src/modules/storage/domain/file-resource.entity';

@Controller('courses')
export class CourseController {
	constructor(
		private readonly findAllCoursesUseCase: FindAllCoursesUseCase,
		private readonly findByIdUseCase: FindCourseByIdUseCase,
		private readonly createCourseUseCase: CreateCourseUseCase,
		private readonly updateCourseUseCase: UpdateCourseUseCase,
		private readonly softDeleteCourseUseCase: SoftDeleteCourseUseCase,
		private readonly findCoursesByMajorUseCase: FindCoursesByMajorUseCase,
		private readonly getFilteredPublicCoursesUseCase: GetFilteredPublicCourseUseCase,
		private readonly getFilesByCourseUseCase: GetFilesByCourseUseCase,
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

		const message = results.length === 0 ? 'No results for this page' : 'Courses fetched successfully';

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

		const { results, totalCount } = await this.getFilteredPublicCoursesUseCase.execute(filters);

		const baseUrl = `${request.url}`;
		const info = buildPaginationInfo(page, limit, totalCount, baseUrl);

		const message = results.length === 0 ? 'No hay cursos para esta página' : 'Cursos cargados correctamente';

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

		return new ApiResponse(responseDto, 'Course fetched successfully', HttpStatus.OK);
	}

	@SwaggerApiResponse({
		status: 200,
		description: 'Curso encontrado correctamente',
	})
	@SwaggerApiResponse({ status: 404, description: 'Curso no encontrado' })
	@ApiOperation({ summary: 'Obtener un curso mediante el ID de carrera' })
	@ApiParam({ name: 'id', type: String, description: 'ID de la carrera' })
	@Get('major/:id')
	async findByMajor(@Param('id') majorId: string): Promise<ApiResponse<GetCourseDto[]>> {
		const courses = await this.findCoursesByMajorUseCase.execute(majorId);

		return new ApiResponse(courses.map(mapToGetCourseDto), 'Cursos de la carrera recuperados');
	}

	@ApiOperation({ summary: 'Crear un curso' })
	@SwaggerApiResponse({ status: 201, description: 'Curso creado' })
	@SwaggerApiResponse({ status: 401, description: 'Credenciales inválidas' })
	@ApiBody({ type: CreateCourseDto })
	@Post()
	async create(@Body() dto: CreateCourseDto): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.createCourseUseCase.execute(dto);
		const responseDto = mapToGetCourseDto(course);

		return new ApiResponse(responseDto, 'Curso creado correctamente', HttpStatus.CREATED);
	}

	@ApiOperation({ summary: 'Actualizar curso por ID' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Curso actualizado correctamente',
	})
	@ApiParam({ name: 'id', type: String })
	@ApiBody({ type: UpdateCourseDto })
	@Patch(':id')
	async update(@Param('id') id: string, @Body() dto: UpdateCourseDto): Promise<ApiResponse<GetCourseDto>> {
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
	async softDelete(@Param('id') id: string): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.softDeleteCourseUseCase.execute(id);
		return new ApiResponse(mapToGetCourseDto(course), 'Curso desactivado');
	}

	@Get(':id/resources')
	@ApiParam({ name: 'id', description: 'ID del curso' })
	@ApiOperation({ summary: 'Obtener recursos subidos para un curso' })
	@SwaggerApiResponse({ status: 200, description: 'Lista de recursos del curso' })
	async getResourcesByCourse(@Param('id') courseId: string): Promise<ApiResponse<FileResource[]>> {
		const resources = await this.getFilesByCourseUseCase.execute(courseId);
		return new ApiResponse(resources, 'Recursos obtenidos correctamente');
	}
}
