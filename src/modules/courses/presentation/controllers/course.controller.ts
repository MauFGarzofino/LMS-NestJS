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
import { CreateCourseDto } from '../dtos/course/createCourseDto';
import { GetCourseDto } from '../dtos/course/getCourseDto';
import { mapToGetCourseDto } from '../mappers/course.mapper';
import { FindAllCoursesUseCase } from '../../application/use-cases/course/find-all-courses.use-case';
import { FindCourseByIdUseCase } from '../../application/use-cases/course/find-course-by-id.use-case';
import { PaginationQueryDto } from 'src/utils/dtos/pagination-query.dto';
import { PaginatedApiResponse } from 'src/utils/dtos/pagination-response.dto';
import { buildPaginationInfo } from 'src/utils/build-pagination-info';
import { UpdateCourseDto } from '../dtos/course/updateCourseDto';
import { UpdateCourseUseCase } from '../../application/use-cases/course/update-course.use-case';
import { SoftDeleteCourseUseCase } from '../../application/use-cases/course/soft-delete-course.use-case';
import { FindCoursesByMajorUseCase } from '../../application/use-cases/course/find-courses-by-major.use-case';
import { PublicCourseDto } from '../dtos/course/publicCourseDto';
import { FindPublicCoursesUseCase } from '../../application/use-cases/course/find-public-courses.use-case';
import { mapToPublicCourseDto } from '../mappers/public-course.mapper';

@Controller('courses')
export class CourseController {
	constructor(
		private readonly findAllCoursesUseCase: FindAllCoursesUseCase,
		private readonly findByIdUseCase: FindCourseByIdUseCase,
		private readonly createCourseUseCase: CreateCourseUseCase,
		private readonly updateCourseUseCase: UpdateCourseUseCase,
		private readonly softDeleteCourseUseCase: SoftDeleteCourseUseCase,
		private readonly findCoursesByMajorUseCase: FindCoursesByMajorUseCase,
		private readonly findPublicCoursesUseCase: FindPublicCoursesUseCase,
	) {}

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

	@Get('public')
	async findPublic(): Promise<ApiResponse<PublicCourseDto[]>> {
		const data = await this.findPublicCoursesUseCase.execute();

		return new ApiResponse(
			data.map(mapToPublicCourseDto),
			'Cursos públicos cargados correctamente',
		);
	}

	@Get('major/:id')
	async findByMajor(
		@Param('id') majorId: string,
	): Promise<ApiResponse<GetCourseDto[]>> {
		const courses = await this.findCoursesByMajorUseCase.execute(majorId);

		// Falta hacer validaciones y pensar bien si el endpoint es correcto
		return new ApiResponse(
			courses.map(mapToGetCourseDto),
			'Cursos de la carrera recuperados',
		);
	}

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

	@Patch(':id')
	async update(
		@Param('id') id: string,
		@Body() dto: UpdateCourseDto,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.updateCourseUseCase.execute(id, dto);
		return new ApiResponse(mapToGetCourseDto(course), 'Curso actualizado');
	}

	@Delete(':id')
	async softDelete(
		@Param('id') id: string,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.softDeleteCourseUseCase.execute(id);
		return new ApiResponse(mapToGetCourseDto(course), 'Curso desactivado');
	}
}
