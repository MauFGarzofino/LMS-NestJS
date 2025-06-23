import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { GetProgramDto } from '../dtos/program/get-program.dto';
import { CreateProgramDto } from '../dtos/program/create-program.dto';
import { UpdateProgramDto } from '../dtos/program/update-program.dto';
import { mapToGetProgramDto } from '../mappers/program.mapper';
import { CreateProgramUseCase } from '../../application/use-cases/program/create-program.use-case';
import { FindProgramByCodeUseCase } from '../../application/use-cases/program/find-program-by-code.use-case';
import { FindAllProgramsUseCase } from '../../application/use-cases/program/find-all-programs.use-case';
import { UpdateProgramUseCase } from '../../application/use-cases/program/update-program.use-case';
import { SoftDeleteProgramUseCase } from '../../application/use-cases/program/soft-delete-program.use-case';
import { PaginationQueryDto } from 'src/utils/dtos/pagination-query.dto';
import { PaginatedApiResponse } from 'src/utils/dtos/pagination-response.dto';
import { buildPaginationInfo } from 'src/utils/build-pagination-info';
import { RequestWithUser } from 'src/utils/types/request-with-user';
import { JwtGuard } from 'src/modules/auth/infrastructure/guards/jwt.guard';
import { GetEnrolledProgramsUseCase } from '../../application/use-cases/program/get-enrolled-programs.use-case';
import { ApiBody, ApiOperation, ApiParam, ApiQuery, ApiSecurity } from '@nestjs/swagger';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';
import { GetProgramOptionsUseCase } from '../../application/use-cases/program/get-program-options.use-case';

@Controller('program')
export class ProgramController {
	constructor(
		private readonly createProgram: CreateProgramUseCase,
		private readonly findAllProgram: FindAllProgramsUseCase,
		private readonly findByCode: FindProgramByCodeUseCase,
		private readonly updateProgram: UpdateProgramUseCase,
		private readonly softDelete: SoftDeleteProgramUseCase,
		private readonly getEnrolledProgram: GetEnrolledProgramsUseCase,
		private readonly getProgramOptions: GetProgramOptionsUseCase,
	) {}

	@Get('options')
	@ApiOperation({ summary: 'Obtener lista de programas para selects' })
	async getOptions(): Promise<ApiResponse<{ acronym: string; name: string }[]>> {
		const options = await this.getProgramOptions.execute();
		return new ApiResponse(options, 'Programas académicos obtenidos correctamente');
	}

	@UseGuards(JwtGuard)
	@Get('assigned')
	@ApiOperation({ summary: 'Obtener los programas donde el estudiante está inscrito' })
	@SwaggerApiResponse({ status: 200, description: 'Lista de programas asignados al estudiante' })
	@ApiSecurity('access_token')
	async getProgramsOfStudent(@Req() req: RequestWithUser): Promise<ApiResponse<{ acronym: string; name: string }[]>> {
		const programs = await this.getEnrolledProgram.execute(req.user.sub);
		return new ApiResponse(programs, 'Programas académicos del estudiante obtenidos correctamente');
	}

	@Get()
	@ApiOperation({ summary: 'Listar todos los programas académicos con paginación' })
	@SwaggerApiResponse({ status: 200, description: 'Listado de programas académicos' })
	@ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
	@ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
	async findAll(
		@Query() pagination: PaginationQueryDto,
		@Req() request: Request,
	): Promise<PaginatedApiResponse<GetProgramDto>> {
		const page = pagination.page ?? 1;
		const limit = pagination.limit ?? 5;

		const { results, totalCount } = await this.findAllProgram.execute({ page, limit });

		const baseUrl = `${request.url}`;
		const info = buildPaginationInfo(page, limit, totalCount, baseUrl);

		const message =
			results.length === 0
				? 'No se encontraron programas para esta página'
				: 'Programas académicos obtenidos correctamente';

		return new PaginatedApiResponse({
			results: results.map(mapToGetProgramDto),
			info,
			message,
		});
	}

	@Get(':acronym')
	@ApiOperation({ summary: 'Obtener información de un programa académico por acrónimo' })
	@SwaggerApiResponse({ status: 200, description: 'Programa encontrado' })
	@SwaggerApiResponse({ status: 404, description: 'Programa no encontrado' })
	@ApiParam({ name: 'acronym', type: String, description: 'Acrónimo del programa académico' })
	async findOne(@Param('acronym') acronym: string): Promise<ApiResponse<GetProgramDto>> {
		const program = await this.findByCode.execute(acronym.toLocaleLowerCase());
		return new ApiResponse(mapToGetProgramDto(program), 'Programa académico encontrado');
	}

	@Post()
	@ApiOperation({ summary: 'Crear un nuevo programa académico' })
	@SwaggerApiResponse({ status: 201, description: 'Programa creado correctamente' })
	@SwaggerApiResponse({ status: 400, description: 'Datos inválidos para crear el programa' })
	@ApiBody({
		type: CreateProgramDto,
		examples: {
			pregrado: {
				summary: 'Ejemplo de programa de pregrado',
				value: {
					name: 'Ingeniería Industrial',
					acronym: 'IND',
					description: 'Formación en sistemas de producción, gestión de calidad y procesos industriales.',
					headerImage: 'https://example.com/headerImages/industrial.png',
					facultyId: '665e97b2f56a24b239de1fb2',
					programType: 'pregrado',
					studyModality: 'semestral',
					durationYears: 5,
				},
			},
			posgrado: {
				summary: 'Ejemplo de programa de posgrado (diplomado)',
				value: {
					name: 'DIPLOMADO EN DESARROLLO DE VIDEOJUEGOS 2D PARA PLATAFORMAS MÓVILES',
					acronym: 'FID-VD2D',
					description: 'Formación intensiva en diseño y desarrollo de videojuegos 2D para dispositivos móviles.',
					headerImage: 'https://example.com/headerImages/diplomado-videojuegos.png',
					facultyId: '665e97b2f56a24b239de1fb2',
					programType: 'posgrado',
					postgraduateLevel: 'diplomado',
					studyModality: 'modular',
					durationMonths: 5,
				},
			},
		},
	})
	async create(@Body() dto: CreateProgramDto): Promise<ApiResponse<GetProgramDto>> {
		const program = await this.createProgram.execute(dto);
		const responseDto = mapToGetProgramDto(program);
		return new ApiResponse(responseDto, 'Programa académico creado correctamente');
	}

	@Patch(':acronym')
	@ApiOperation({ summary: 'Actualizar datos de un programa académico existente' })
	@SwaggerApiResponse({ status: 200, description: 'Programa académico actualizado correctamente' })
	@SwaggerApiResponse({ status: 404, description: 'Programa no encontrado' })
	@ApiParam({ name: 'acronym', type: String, description: 'Acrónimo del programa académico a actualizar' })
	@ApiBody({
		type: UpdateProgramDto,
		examples: {
			pregrado: {
				summary: 'Ejemplo de actualización para programa de pregrado',
				value: {
					name: 'Ingeniería en Tecnología de la Información',
					acronym: 'TIC',
					description: 'Formación en gestión y desarrollo de tecnologías de la información.',
					headerImage: 'https://example.com/headerImages/tic.png',
					facultyId: '665e97b2f56a24b239de1fb2',
					programType: 'pregrado',
					studyModality: 'semestral',
					durationYears: 5,
				},
			},
			posgrado: {
				summary: 'Ejemplo de actualización para programa de posgrado',
				value: {
					name: 'Diplomado en Ciencia de Datos',
					acronym: 'DCD',
					description: 'Especialización en análisis y ciencia de datos.',
					headerImage: 'https://example.com/headerImages/dcd.png',
					facultyId: '665e97b2f56a24b239de1fb2',
					programType: 'posgrado',
					postgraduateLevel: 'diplomado',
					studyModality: 'modular',
					durationMonths: 6,
				},
			},
		},
	})
	async update(@Param('acronym') code: string, @Body() dto: UpdateProgramDto): Promise<ApiResponse<GetProgramDto>> {
		const updated = await this.updateProgram.execute(code, dto);
		return new ApiResponse(mapToGetProgramDto(updated), 'Programa académico actualizado correctamente');
	}

	@Delete(':acronym')
	@ApiOperation({ summary: 'Eliminar lógicamente un programa académico' })
	@SwaggerApiResponse({ status: 200, description: 'Programa desactivado correctamente' })
	@ApiParam({ name: 'acronym', type: String, description: 'Acrónimo del programa académico a eliminar' })
	async delete(@Param('acronym') acronym: string): Promise<ApiResponse<GetProgramDto>> {
		const program = await this.softDelete.execute(acronym.toLocaleLowerCase());
		return new ApiResponse(mapToGetProgramDto(program), 'Programa eliminado correctamente');
	}
}
