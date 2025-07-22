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
  UploadedFile,
  UseInterceptors,
  UseGuards,
} from '@nestjs/common';
import { ApiOperation, ApiBody, ApiParam, ApiConsumes } from '@nestjs/swagger';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';
// Cambia todas las importaciones a esta ruta consistente
import { LiteCourseInfo } from '../../domain/value-objects/lite-course-info';

import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { PaginationQueryDto } from 'src/utils/dtos/pagination-query.dto';
import { PaginatedApiResponse } from 'src/utils/dtos/pagination-response.dto';
import { buildPaginationInfo } from 'src/utils/build-pagination-info';
import { RequestWithUser } from 'src/utils/types/request-with-user';

import { CreateCourseUseCase } from '../../application/use-cases/create-course.use-case';
import { UpdateCourseUseCase } from '../../application/use-cases/update-course.use-case';
import { SoftDeleteCourseUseCase } from '../../application/use-cases/soft-delete-course.use-case';
import { FindAllCoursesUseCase } from '../../application/use-cases/find-all-courses.use-case';
import { FindCoursesByProgramUseCase } from '../../application/use-cases/find-courses-by-program.use-case';
import { GetFilteredPublicCourseUseCase } from '../../application/use-cases/get-filtered-public-course.use-case';
import { AssignTeacherToCourseUseCase } from '../../application/use-cases/assign-teacher-to-course.use-case';
import { UnassignTeacherFromCourseUseCase } from '../../application/use-cases/unassing-teacher-from-course.use-case';
import { GetCoursesGroupedByAcademicLevelUseCase } from '../../application/use-cases/get-courses-grouped-by-academic-level.use-case';
import { FindCourseBySlugUseCase } from '../../application/use-cases/find-course-by-slug.use-case';
import { GetResourcesByCourseUseCase } from '../../application/use-cases/get-resources-by-course.use-case';

import { UploadSingleImageInterceptor } from 'src/modules/storage/presentation/interceptors/upload-single-image.interceptor';
import { JwtGuard } from 'src/modules/auth/infrastructure/guards/jwt.guard';

import { GetCourseDto } from '../dtos/get-course.dto';
import { CreateCourseDto } from '../dtos/create-course.dto';
import { UpdateCourseDto } from '../dtos/update-course.dto';
import { AssignTeacherDto } from '../dtos/assign-teacher.dto';
import { PublicCourseDto } from '../dtos/public-course.dto';
import { FindPublicCoursesFilterDto } from '../dtos/find-public-courses-filter.dto';

import { mapToGetCourseDto } from '../mappers/course.mapper';
import { mapToPublicCourseDto } from '../mappers/course.mapper';

import { FileResource } from 'src/modules/storage/domain/file-resource.entity';
import { GroupedCoursesResponse } from 'src/utils/dtos/grouped-courses-response.dto';


@Controller('')
export class CourseController {
  constructor(
    private readonly findAllCoursesUseCase: FindAllCoursesUseCase,
    private readonly findBySlugUseCase: FindCourseBySlugUseCase,
    private readonly createCourseUseCase: CreateCourseUseCase,
    private readonly updateCourseUseCase: UpdateCourseUseCase,
    private readonly softDeleteCourseUseCase: SoftDeleteCourseUseCase,
    private readonly findCoursesByProgramUseCase: FindCoursesByProgramUseCase,
    private readonly getFilteredPublicCoursesUseCase: GetFilteredPublicCourseUseCase,
    private readonly getResourcesByCourseUseCase: GetResourcesByCourseUseCase,
    private readonly assignTeacherToCourseUseCase: AssignTeacherToCourseUseCase,
    private readonly unassignTeacherFromCourseUseCase: UnassignTeacherFromCourseUseCase,
    private readonly getCoursesGrouped: GetCoursesGroupedByAcademicLevelUseCase,
  ) {}

  @ApiOperation({ summary: 'Listar todos los cursos con paginación' })
  @SwaggerApiResponse({ status: 401, description: 'No autenticado' })
  @Get('/courses')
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

  @Get('program/:programAcronym/course/:slug')
  @ApiOperation({ summary: 'Obtener un curso mediante slug y acrónimo de programa' })
  @ApiParam({ name: 'programAcronym', type: String })
  @ApiParam({ name: 'slug', type: String })
  async findBySlugAndProgram(
    @Param('programAcronym') programAcronym: string,
    @Param('slug') slug: string,
  ): Promise<ApiResponse<GetCourseDto>> {
    const course = await this.findBySlugUseCase.execute({ slug, programAcronym });
    return new ApiResponse(mapToGetCourseDto(course), 'Curso obtenido correctamente', HttpStatus.OK);
  }

  @ApiOperation({ summary: 'Obtener todos los cursos activos de un programa por acrónimo' })
  @SwaggerApiResponse({ status: 200, description: 'Cursos del programa recuperados correctamente' })
  @SwaggerApiResponse({ status: 404, description: 'Programa o cursos no encontrados' })
  @Get('programs/:programAcronym')
  async findByProgramAcronym(@Param('programAcronym') programAcronym: string): Promise<ApiResponse<GetCourseDto[]>> {
    const courses = await this.findCoursesByProgramUseCase.execute(programAcronym);
    return new ApiResponse(courses.map(mapToGetCourseDto), 'Cursos del programa recuperados correctamente');
  }

  @SwaggerApiResponse({ status: 201, description: 'Curso creado correctamente' })
  @SwaggerApiResponse({ status: 400, description: 'Datos inválidos' })
  @UseInterceptors(UploadSingleImageInterceptor('course-image'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string', example: 'Cálculo I' },
        description: { type: 'string', example: 'Curso básico' },
        programAcronym: { type: 'string', example: 'TIC' },
        teacherId: { type: 'string', example: '67fefc84e8830c78063612f5' },
        academicLevel: { type: 'number', example: 1 },
        academicPeriod: { type: 'string', example: '2025-I' },
        subjectCode: { type: 'string', example: 'MAT101' },
        group: { type: 'number', example: '1' },
        enrollmentCode: { type: 'string', example: 'TB065HZX' },
        evaluationCriteria: {
          type: 'object',
          properties: {
            code: { type: 'string', example: 'G' },
            quizWeight: { type: 'number', example: 25 },
            taskWeight: { type: 'number', example: 25 },
            finalExamWeight: { type: 'number', example: 50 },
          },
        },
        file: { type: 'string', format: 'binary' },
      },
      required: ['name', 'academicLevel', 'academicPeriod'],
    },
  })
  @Post('/courses')
  async create(
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: CreateCourseDto,
  ): Promise<ApiResponse<GetCourseDto>> {
    const course = await this.createCourseUseCase.execute(dto, file);
    return new ApiResponse(mapToGetCourseDto(course), 'Curso creado correctamente', HttpStatus.CREATED);
  }

  @Patch('programs/:programAcronym/course/:slug')
  @ApiOperation({ summary: 'Actualizar curso por slug y acrónimo de programa' })
  @ApiParam({ name: 'programAcronym', type: String })
  @ApiParam({ name: 'slug', type: String })
  @UseInterceptors(UploadSingleImageInterceptor('course-image'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string', example: 'Cálculo I' },
        description: { type: 'string', example: 'Curso básico' },
        programAcronym: { type: 'string', example: 'TIC' },
        teacherId: { type: 'string', example: '67fefc84e8830c78063612f5' },
        academicLevel: { type: 'number', example: 1 },
        academicPeriod: { type: 'string', example: '2025-I' },
        subjectCode: { type: 'string', example: 'MAT101' },
        group: { type: 'string', example: '1' },
        enrollmentCode: { type: 'string', example: 'TB065HZX' },
        evaluationCriteria: {
          type: 'object',
          properties: {
            code: { type: 'string', example: 'G' },
            quizWeight: { type: 'number', example: 25 },
            taskWeight: { type: 'number', example: 25 },
            finalExamWeight: { type: 'number', example: 50 },
          },
        },
        file: { type: 'string', format: 'binary' },
      },
    },
  })
  async update(
    @Param('programAcronym') programAcronym: string,
    @Param('slug') slug: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: UpdateCourseDto,
  ): Promise<ApiResponse<GetCourseDto>> {
    const course = await this.updateCourseUseCase.execute({ slug, programAcronym, dto, file });
    return new ApiResponse(mapToGetCourseDto(course), 'Curso actualizado');
  }

  @Delete('programs/:programAcronym/course/:slug')
  @ApiOperation({ summary: 'Desactivar curso (soft delete)' })
  @ApiParam({ name: 'programAcronym', type: String })
  @ApiParam({ name: 'slug', type: String })
  @SwaggerApiResponse({
    status: 200,
    description: 'Curso desactivado correctamente',
  })
  async softDelete(
    @Param('programAcronym') programAcronym: string,
    @Param('slug') slug: string,
  ): Promise<ApiResponse<GetCourseDto>> {
    const course = await this.softDeleteCourseUseCase.execute({ slug, programAcronym });
    return new ApiResponse(mapToGetCourseDto(course), 'Curso desactivado');
  }

  @Get('programs/:programAcronym/course/:slug/resources')
  @ApiOperation({ summary: 'Obtener recursos subidos para un curso' })
  @ApiParam({ name: 'programAcronym', type: String, description: 'Acrónimo del programa' })
  @ApiParam({ name: 'slug', type: String, description: 'Slug del curso' })
  @SwaggerApiResponse({ status: 200, description: 'Lista de recursos del curso' })
  async getResourcesByCourse(
    @Param('programAcronym') programAcronym: string,
    @Param('slug') slug: string,
  ): Promise<ApiResponse<FileResource[]>> {
    const resources = await this.getResourcesByCourseUseCase.execute({ slug, programAcronym });
    return new ApiResponse(resources, 'Recursos obtenidos correctamente');
  }

  @Patch('programs/:programAcronym/course/:slug/assign-teacher')
  @ApiOperation({ summary: 'Asignar un docente a un curso' })
  @ApiParam({ name: 'programAcronym', description: 'Acrónimo del programa', type: String })
  @ApiParam({ name: 'slug', description: 'Slug del curso', type: String })
  @ApiBody({ type: AssignTeacherDto })
  @SwaggerApiResponse({ status: 200, description: 'Docente asignado correctamente' })
  @SwaggerApiResponse({ status: 404, description: 'Curso o docente no encontrado' })
  async assignTeacher(
    @Param('programAcronym') programAcronym: string,
    @Param('slug') slug: string,
    @Body() dto: AssignTeacherDto,
  ): Promise<ApiResponse<GetCourseDto>> {
    const course = await this.assignTeacherToCourseUseCase.execute({ slug, programAcronym, teacherId: dto.teacherId });
    return new ApiResponse(mapToGetCourseDto(course), 'Docente asignado correctamente');
  }

  @Patch('program/:programAcronym/course/:slug/unassign-teacher')
  @ApiOperation({ summary: 'Desasignar docente de un curso' })
  @ApiParam({ name: 'programAcronym', description: 'Acrónimo del programa', type: String })
  @ApiParam({ name: 'slug', description: 'Slug del curso', type: String })
  @SwaggerApiResponse({ status: 200, description: 'Docente desasignado correctamente' })
  @SwaggerApiResponse({ status: 404, description: 'Curso no encontrado' })
  async unassignTeacher(
    @Param('programAcronym') programAcronym: string,
    @Param('slug') slug: string,
  ): Promise<ApiResponse<GetCourseDto>> {
    const course = await this.unassignTeacherFromCourseUseCase.execute({ slug, programAcronym });
    return new ApiResponse(mapToGetCourseDto(course), 'Docente desasignado correctamente');
  }

  @UseGuards(JwtGuard)
  @Get('program/:programAcronym/courses/grouped')
  @ApiOperation({ summary: 'Obtener cursos agrupados por nivel académico (semestre o módulo)' })
  @ApiParam({ name: 'programAcronym', description: 'Acrónimo del programa académico' })
  @SwaggerApiResponse({
    status: 200,
    description: 'Cursos agrupados correctamente por nivel académico',
  })
  async getCoursesGroupedByLevel(
    @Param('programAcronym') programAcronym: string,
    @Req() req: RequestWithUser,
  ): Promise<GroupedCoursesResponse> {
    // Aquí asumo que la función retorna data con el nuevo tipo LiteCourseInfo
    const result = await this.getCoursesGrouped.execute(programAcronym, req.user.sub);

    const message = result.data.length
      ? `Cursos agrupados por ${result.studyModality} cargados correctamente`
      : 'No hay cursos asignados a este programa académico';

    return new GroupedCoursesResponse(result.studyModality, result.data, message);
  }
}
