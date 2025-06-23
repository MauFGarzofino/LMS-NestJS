import { Body, Controller, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiSecurity, ApiQuery } from '@nestjs/swagger';
import { JwtGuard } from 'src/modules/auth/infrastructure/guards/jwt.guard';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { CreateFacultyUseCase } from '../../application/use-cases/faculty/create-faculty.use-case';
import { FindAllFacultiesUseCase } from '../../application/use-cases/faculty/find-all-faculty.use-case';
import { FindFacultyByIdUseCase } from '../../application/use-cases/faculty/find-faculty-by-id.use-case';
import { SoftDeleteFacultyUseCase } from '../../application/use-cases/faculty/soft-delete-faculty.use-case';
import { UpdateFacultyUseCase } from '../../application/use-cases/faculty/update-faculty.use-case';
import { Faculty } from '../../domain/entities/faculty.entity';
import { CreateFacultyDto } from '../dtos/faculty/create-faculty.dto';
import { UpdateFacultyDto } from '../dtos/faculty/update-faculty.dto';
import { buildPaginationInfo } from 'src/utils/build-pagination-info';
import { PaginationQueryDto } from 'src/utils/dtos/pagination-query.dto';
import { PaginatedApiResponse } from 'src/utils/dtos/pagination-response.dto';
import { mapToGetFacultyDto } from '../mappers/faculty.mapper';
import { GetFacultyDto } from '../dtos/faculty/get-faculty.dto';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';

@ApiTags('Facultades')
@Controller('faculty')
export class FacultyController {
	constructor(
		private readonly createFaculty: CreateFacultyUseCase,
		private readonly updateFaculty: UpdateFacultyUseCase,
		private readonly findAllFaculties: FindAllFacultiesUseCase,
		private readonly findById: FindFacultyByIdUseCase,
		private readonly softDeleteFaculty: SoftDeleteFacultyUseCase,
	) {}

	@UseGuards(JwtGuard)
	@Post()
	@ApiOperation({ summary: 'Crear una nueva facultad' })
	@ApiSecurity('access_token')
	async create(@Body() dto: CreateFacultyDto): Promise<ApiResponse<Faculty>> {
		const created = await this.createFaculty.execute(dto);
		return new ApiResponse(created);
	}

	@UseGuards(JwtGuard)
	@Patch(':id')
	@ApiOperation({ summary: 'Actualizar una facultad' })
	@ApiSecurity('access_token')
	async update(@Param('id') id: string, @Body() dto: UpdateFacultyDto): Promise<ApiResponse<Faculty>> {
		const updated = await this.updateFaculty.execute(id, dto);
		return new ApiResponse(updated);
	}

	@UseGuards(JwtGuard)
	@Get()
	@ApiOperation({ summary: 'Listar todas las facultades disponibles (con paginación)' })
	@SwaggerApiResponse({ status: 200, description: 'Listado de facultades' })
	@ApiSecurity('access_token')
	@ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
	@ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
	async findAll(
		@Query() pagination: PaginationQueryDto,
		@Req() request: Request,
	): Promise<PaginatedApiResponse<GetFacultyDto>> {
		const page = pagination.page ?? 1;
		const limit = pagination.limit ?? 5;

		const { results, totalCount } = await this.findAllFaculties.execute({ page, limit });

		const baseUrl = `${request.url}`;
		const info = buildPaginationInfo(page, limit, totalCount, baseUrl);

		const message =
			results.length === 0 ? 'No se encontraron resultados para esta página' : 'Facultades obtenidas correctamente';

		return new PaginatedApiResponse<GetFacultyDto>({
			results: results.map(mapToGetFacultyDto),
			info,
			message,
		});
	}

	@UseGuards(JwtGuard)
	@Get(':id')
	@ApiOperation({ summary: 'Obtener una facultad por ID' })
	@ApiSecurity('access_token')
	async findOne(@Param('id') id: string): Promise<ApiResponse<Faculty>> {
		const faculty = await this.findById.execute(id);
		return new ApiResponse(faculty);
	}

	@UseGuards(JwtGuard)
	@Patch(':id/disable')
	@ApiOperation({ summary: 'Desactivar (eliminar lógicamente) una facultad' })
	@ApiSecurity('access_token')
	async softDelete(@Param('id') id: string): Promise<ApiResponse<Faculty>> {
		const deleted = await this.softDeleteFaculty.execute(id);
		return new ApiResponse(deleted);
	}
}
