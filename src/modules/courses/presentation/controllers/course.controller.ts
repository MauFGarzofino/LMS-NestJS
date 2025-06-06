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
import { AssignTeacherToCourseUseCase } from '../../application/use-cases/course/assign-teacher-to-course.use-case';
import { UnassignTeacherFromCourseUseCase } from '../../application/use-cases/course/unassing-teacher-from-course.use-case';
import { AssignTeacherDto } from '../dtos/course/assign-teacher.dto';
import { GetCoursesGroupedByAcademicLevelUseCase } from '../../application/use-cases/course/get-courses-grouped-by-academic-level.use-case';
import { LiteCourseInfo } from '../../domain/value-objects/lite-course-info';
import { GroupedCoursesResponse } from 'src/utils/dtos/grouped-courses-response.dto';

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
		private readonly assignTeacherToCourseUseCase: AssignTeacherToCourseUseCase,
		private readonly unassignTeacherFromCourseUseCase: UnassignTeacherFromCourseUseCase,
		private readonly getCoursesGrouped: GetCoursesGroupedByAcademicLevelUseCase,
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
			results.length === 0 ? 'No se encontraron resultados para esta página' : 'Cursos obtenidos correctamente';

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
	@Get('program/:id')
	async findByMajor(@Param('id') programId: string): Promise<ApiResponse<GetCourseDto[]>> {
		const courses = await this.findCoursesByMajorUseCase.execute(programId);

		return new ApiResponse(courses.map(mapToGetCourseDto), 'Cursos de la carrera recuperados');
	}

	@ApiOperation({ summary: 'Crear un nuevo curso' })
	@SwaggerApiResponse({ status: 201, description: 'Curso creado correctamente' })
	@SwaggerApiResponse({ status: 400, description: 'Datos inválidos' })
	@ApiBody({
		type: CreateCourseDto,
		examples: {
			pregrado: {
				summary: 'Ejemplo para un curso de pregrado',
				value: {
					name: 'Cálculo I',
					description: 'Curso de introducción al cálculo diferencial',
					image: 'https://ejemplo.com/imagen-curso.jpg',
					programId: '665e97b2f56a24b239de1fb2',
					teacherId: '665e9c13c8491e30ddf6e7b1',
					academicLevel: 1,
					academicPeriod: '2025-I',
				},
			},
		},
	})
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

	@Patch(':id/assign-teacher')
	@ApiOperation({ summary: 'Asignar un docente a un curso' })
	@ApiParam({ name: 'id', description: 'ID del curso', type: String })
	@SwaggerApiResponse({ status: 200, description: 'Docente asignado correctamente' })
	@SwaggerApiResponse({ status: 404, description: 'Curso o docente no encontrado' })
	async assignTeacher(
		@Param('id') courseId: string,
		@Body() dto: AssignTeacherDto,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.assignTeacherToCourseUseCase.execute(courseId, dto.teacherId);
		const dtoResponse = mapToGetCourseDto(course);
		return new ApiResponse(dtoResponse, 'Docente asignado correctamente');
	}

	@Patch(':id/unassign-teacher')
	@ApiOperation({ summary: 'Desasignar docente de un curso' })
	@ApiParam({ name: 'id', description: 'ID del curso', type: String })
	@SwaggerApiResponse({ status: 200, description: 'Docente desasignado correctamente' })
	@SwaggerApiResponse({ status: 404, description: 'Curso no encontrado' })
	async unassignTeacher(@Param('id') courseId: string): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.unassignTeacherFromCourseUseCase.execute(courseId);
		const dto = mapToGetCourseDto(course);
		return new ApiResponse(dto, 'Docente desasignado correctamente');
	}

	@Get(':id/courses/grouped')
	@ApiOperation({ summary: 'Obtener cursos agrupados por nivel académico (semestre o módulo)' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Cursos agrupados correctamente por nivel académico',
	})
	@ApiParam({ name: 'id', description: 'ID del programa académico' })
	async getCoursesGroupedByLevel(@Param('id') id: string): Promise<GroupedCoursesResponse> {
		const result = await this.getCoursesGrouped.execute(id);

		const message = result.data.length
			? `Cursos agrupados por ${result.groupBy} cargados correctamente`
			: 'No hay cursos asignados a este programa académico';

		return new GroupedCoursesResponse(result.groupBy, result.data, message);
	}
}
