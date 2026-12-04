import { ApiBody, ApiConsumes, ApiOperation, ApiParam, ApiQuery, ApiSecurity, ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';
import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UploadedFile, UseFilters, UseGuards, UseInterceptors } from '@nestjs/common';
import { CreateProgramUseCase } from '../../application/create-program.use-case';
import { FindAllProgramsUseCase } from '../../application/find-all-programs.use-case';
import { FindProgramByCodeUseCase } from '../../application/find-program-by-code.use-case';
import { UpdateProgramUseCase } from '../../application/update-program.use-case';
import { SoftDeleteProgramUseCase } from '../../application/soft-delete-program.use-case';
import { GetEnrolledProgramsUseCase } from '../../application/get-enrolled-programs.use-case';
import { GetProgramOptionsUseCase } from '../../application/get-program-options.use-case';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { JwtGuard } from 'src/modules/auth/infrastructure/guards/jwt.guard';
import { RequestWithUser } from 'src/utils/types/request-with-user';
import { PaginationQueryDto } from 'src/utils/dtos/pagination-query.dto';
import { PaginatedApiResponse } from 'src/utils/dtos/pagination-response.dto';
import { GetProgramDto } from '../dtos/get-program.dto';
import { buildPaginationInfo } from 'src/utils/build-pagination-info';
import { CreateProgramDto } from '../dtos/create-program.dto';
import { UpdateProgramDto } from '../dtos/update-program.dto';
import { mapToGetProgramDto } from '../mappers/program.mapper';
import { MulterExceptionFilter } from 'src/utils/types/filters/multer-exception.filter';
import { UploadSingleImageInterceptor } from 'src/modules/storage/presentation/interceptors/upload-single-image.interceptor';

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
    ) { }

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

    @UseGuards(JwtGuard)
    @UseFilters(MulterExceptionFilter)
    @UseInterceptors(UploadSingleImageInterceptor('program-header'))
    @ApiConsumes('multipart/form-data')
    @Post()
    @ApiOperation({ summary: 'Crear un nuevo programa académico' })
    @SwaggerApiResponse({ status: 201, description: 'Programa creado correctamente' })
    @SwaggerApiResponse({ status: 400, description: 'Datos inválidos para crear el programa' })
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                name: { type: 'string', example: 'Ingeniería de Sistemas' },
                acronym: { type: 'string', example: 'SIS' },
                description: { type: 'string', example: 'Descripción del programa' },
                facultyShortName: { type: 'string', example: 'CyT' },
                programType: { type: 'string', example: 'pregrado' },
                postgraduateLevel: { type: 'string', example: 'diplomado' },
                studyModality: { type: 'string', example: 'modular' },
                durationYears: { type: 'number', example: 5 },
                durationMonths: { type: 'number', example: 6 },
                file: {
                    type: 'string',
                    format: 'binary',
                    description: 'Imagen del encabezado del programa académico',
                },
            },
            required: ['name', 'acronym', 'facultyShortName', 'programType', 'studyModality'],
        },
    })
    async create(
        @Body() dto: CreateProgramDto,
        @UploadedFile() file: Express.Multer.File,
    ): Promise<ApiResponse<GetProgramDto>> {
        console.log('dto', dto);
        const headerImage = file ? `/uploads/program-header/${file.filename}` : undefined;
        const program = await this.createProgram.execute({
            ...dto,
            ...(headerImage ? { headerImage } : {}),
        });
        const responseDto = mapToGetProgramDto(program);
        return new ApiResponse(responseDto, 'Programa académico creado correctamente');
    }

    @UseGuards(JwtGuard)
    @UseFilters(MulterExceptionFilter)
    @UseInterceptors(UploadSingleImageInterceptor('program-header'))
    @ApiConsumes('multipart/form-data')
    @Patch(':acronym')
    @ApiOperation({ summary: 'Actualizar datos de un programa académico existente' })
    @SwaggerApiResponse({ status: 200, description: 'Programa académico actualizado correctamente' })
    @SwaggerApiResponse({ status: 404, description: 'Programa no encontrado' })
    @ApiParam({ name: 'acronym', type: String, description: 'Acrónimo del programa académico a actualizar' })
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                name: { type: 'string', example: 'Ingeniería en Ciencias de la Computación' },
                acronym: { type: 'string', example: 'ICC' },
                description: { type: 'string', example: 'Programa actualizado con enfoque en IA y ciencia de datos.' },
                facultyShortName: { type: 'string', example: 'FCT' },
                programType: { type: 'string', enum: ['pregrado', 'posgrado'], example: 'pregrado' },
                postgraduateLevel: { type: 'string', enum: ['diplomado', 'maestria', 'doctorado'], example: 'maestria' },
                studyModality: { type: 'string', enum: ['semestral', 'modular'], example: 'semestral' },
                durationYears: { type: 'number', example: 4 },
                durationMonths: { type: 'number', example: 0 },
                file: {
                    type: 'string',
                    format: 'binary',
                    description: 'Nueva imagen del encabezado del programa académico (headerImage)',
                },
            },
        },
    })
    async update(
        @Param('acronym') code: string,
        @Body() dto: UpdateProgramDto,
        @UploadedFile() file: Express.Multer.File,
    ): Promise<ApiResponse<GetProgramDto>> {
        const headerImage = file ? `/uploads/program/${file.filename}` : undefined;

        const updated = await this.updateProgram.execute(code, {
            ...dto,
            ...(headerImage ? { headerImage } : {}),
        });

        return new ApiResponse(
            mapToGetProgramDto(updated),
            'Programa académico actualizado correctamente',
        );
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
