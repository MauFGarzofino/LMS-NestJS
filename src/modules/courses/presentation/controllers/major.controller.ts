import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { GetMajorDto } from '../dtos/major/get-major.dto';
import { CreateMajorDto } from '../dtos/major/create-major.dto';
import { UpdateMajorDto } from '../dtos/major/update-major.dto';
import { mapToGetMajorDto } from '../mappers/major.mapper';
import { CreateMajorUseCase } from '../../application/use-cases/major/create-major.use-case';
import { FindMajorByIdUseCase } from '../../application/use-cases/major/find-major-by-id.use-case';
import { FindAllMajorsUseCase } from '../../application/use-cases/major/find-all-majors.use-case';
import { UpdateMajorUseCase } from '../../application/use-cases/major/update-major.use-case';
import { SoftDeleteMajorUseCase } from '../../application/use-cases/major/soft-delete-major.use-case';
import { ExistsByCodeUseCase } from '../../application/use-cases/major/exists-by-code.use-case';
import { PaginationQueryDto } from 'src/utils/dtos/pagination-query.dto';
import { PaginatedApiResponse } from 'src/utils/dtos/pagination-response.dto';
import { buildPaginationInfo } from 'src/utils/build-pagination-info';
import { RequestWithUser } from 'src/utils/types/request-with-user';
import { JwtGuard } from 'src/modules/auth/infrastructure/guards/jwt.guard';
import { GetEnrolledMajorsUseCase } from '../../application/use-cases/major/get-enrolled-majors.use-case';
import { ApiBody, ApiOperation, ApiParam, ApiQuery, ApiSecurity } from '@nestjs/swagger';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';

@Controller('majors')
export class MajorController {
	constructor(
		private readonly createMajorUseCase: CreateMajorUseCase,
		private readonly findAllMajorsUseCase: FindAllMajorsUseCase,
		private readonly findByIdUseCase: FindMajorByIdUseCase,
		private readonly updateMajorUseCase: UpdateMajorUseCase,
		private readonly softDeleteMajorUseCase: SoftDeleteMajorUseCase,
		private readonly existsByCodeUseCase: ExistsByCodeUseCase,
		private readonly getEnrolledMajorsUseCase: GetEnrolledMajorsUseCase,
	) {}

	@UseGuards(JwtGuard)
	@Get('assigned')
	@ApiOperation({ summary: 'Obtener carreras donde el estudiante está inscrito' })
	@SwaggerApiResponse({ status: 200, description: 'Lista de carreras asignadas al estudiante' })
	@ApiSecurity('access_token')
	async getMajorsOfStudent(@Req() req: RequestWithUser): Promise<ApiResponse<{ name: string; id: string }[]>> {
		const majors = await this.getEnrolledMajorsUseCase.execute(req.user.sub);
		return new ApiResponse(majors);
	}

	@Get()
	@ApiOperation({ summary: 'Listar todas las carreras disponibles (con paginación)' })
	@SwaggerApiResponse({ status: 200, description: 'Listado de carreras' })
	@ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
	@ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
	async findAll(
		@Query() pagination: PaginationQueryDto,
		@Req() request: Request,
	): Promise<PaginatedApiResponse<GetMajorDto>> {
		const page = pagination.page ?? 1;
		const limit = pagination.limit ?? 5;

		const { results, totalCount } = await this.findAllMajorsUseCase.execute({
			page,
			limit,
		});

		const baseUrl = `${request.url}`;
		const info = buildPaginationInfo(page, limit, totalCount, baseUrl);

		const message = results.length === 0 ? 'No results for this page' : 'Majors fetched successfully';

		return new PaginatedApiResponse({
			results: results.map(mapToGetMajorDto),
			info,
			message,
		});
	}

	@Get(':id')
	@ApiOperation({ summary: 'Obtener información de una carrera por ID' })
	@SwaggerApiResponse({ status: 200, description: 'Carrera encontrada' })
	@SwaggerApiResponse({ status: 404, description: 'Carrera no encontrada' })
	@ApiParam({ name: 'id', type: String, description: 'ID de la carrera' })
	async findOne(@Param('id') id: string): Promise<ApiResponse<GetMajorDto>> {
		const user = await this.findByIdUseCase.execute(id);
		return new ApiResponse(mapToGetMajorDto(user), 'Major found');
	}

	@Post()
	@ApiOperation({ summary: 'Crear una nueva carrera' })
	@SwaggerApiResponse({ status: 201, description: 'Carrera creada correctamente' })
	@SwaggerApiResponse({ status: 400, description: 'Datos inválidos para crear la carrera' })
	@ApiBody({
		type: CreateMajorDto,
		examples: {
			ejemplo: {
				summary: 'Ejemplo de creación de carrera',
				value: {
					name: 'Diseño y Animación Digital',
					description: 'El diseño y la animación...',
					facultyName: 'Facultad de Ciencias y Tecnología',
					code: 'DAD',
					image: 'https://example.com/images/logo.png',
				},
			},
		},
	})
	async create(@Body() dto: CreateMajorDto): Promise<ApiResponse<GetMajorDto>> {
		const major = await this.createMajorUseCase.execute(dto);
		const responseDto = mapToGetMajorDto(major);
		return new ApiResponse(responseDto, 'Major created');
	}

	@Patch(':id')
	@ApiOperation({ summary: 'Actualizar datos de una carrera existente' })
	@SwaggerApiResponse({ status: 200, description: 'Carrera actualizada correctamente' })
	@SwaggerApiResponse({ status: 404, description: 'Carrera no encontrada' })
	@ApiParam({ name: 'id', type: String, description: 'ID de la carrera a actualizar' })
	@ApiBody({
		type: UpdateMajorDto,
		examples: {
			ejemplo: {
				summary: 'Ejemplo de actualización',
				value: {
					name: 'Ingeniería en tecnología de la información',
					facultyName: 'Facultad de Ciencias y Tecnología',
					description: 'Las tecnologías de información...',
					code: 'TIC',
					image: 'https://exampled.com/img/tic.png',
				},
			},
		},
	})
	async update(@Param('id') id: string, @Body() dto: UpdateMajorDto): Promise<ApiResponse<GetMajorDto>> {
		const major = await this.updateMajorUseCase.execute(id, dto);
		return new ApiResponse(major, 'Major updated');
	}

	@Delete(':id')
	async delete(@Param('id') id: string): Promise<ApiResponse<GetMajorDto>> {
		const major = await this.softDeleteMajorUseCase.execute(id);
		return new ApiResponse(major, 'Major deleted');
	}

	@Get('code/:id')
	async getCode(@Param('id') id: string): Promise<ApiResponse<boolean>> {
		const major = await this.existsByCodeUseCase.execute(id);
		return new ApiResponse(major, 'Major code fetched successfully');
	}
}
