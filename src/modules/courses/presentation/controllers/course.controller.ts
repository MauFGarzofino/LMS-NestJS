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
import { CreateTopicDto } from '../dtos/topic/create-topic.dto';
import { UpdateTopicDto } from '../dtos/topic/updated-topic.dto';
import { AddTopicUseCase } from '../../application/use-cases/topic/add-topic.use-case';
import { RemoveTopicUseCase } from '../../application/use-cases/topic/remove-topic.use-case';
import { UpdateTopicUseCase } from '../../application/use-cases/topic/update-topic.use-case';
import { GetFilteredPublicCourseUseCase } from '../../application/use-cases/course/get-filtered-public-course.use-case';
import { FindPublicCoursesFilterDto } from '../dtos/course/find-public-courses-filter.dto';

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
