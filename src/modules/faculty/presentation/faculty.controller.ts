import { Body, Controller, Get, Param, Patch, Post, Query, Req, UploadedFile, UseFilters, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiSecurity, ApiQuery, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { JwtGuard } from 'src/modules/auth/infrastructure/guards/jwt.guard';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { buildPaginationInfo } from 'src/utils/build-pagination-info';
import { PaginationQueryDto } from 'src/utils/dtos/pagination-query.dto';
import { PaginatedApiResponse } from 'src/utils/dtos/pagination-response.dto';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';
import { UpdateFacultyUseCase } from '../application/update-faculty.use-case';
import { CreateFacultyUseCase } from '../application/create-faculty.use-case';
import { FindAllFacultiesUseCase } from '../application/find-all-faculty.use-case';
import { FindFacultyByIdUseCase } from '../application/find-faculty-by-id.use-case';
import { SoftDeleteFacultyUseCase } from '../application/soft-delete-faculty.use-case';
import { CreateFacultyDto } from './dtos/create-faculty.dto';
import { Faculty } from '../domain/faculty.entity';
import { UpdateFacultyDto } from './dtos/update-faculty.dto';
import { GetFacultyDto } from './dtos/get-faculty.dto';
import { mapToGetFacultyDto } from './faculty.mapper';
import { MulterExceptionFilter } from 'src/utils/types/filters/multer-exception.filter';
import { UploadSingleImageInterceptor } from 'src/modules/storage/presentation/interceptors/upload-single-image.interceptor';

@ApiTags('Facultades')
@Controller('faculty')
export class FacultyController {
    constructor(
        private readonly createFaculty: CreateFacultyUseCase,
        private readonly updateFaculty: UpdateFacultyUseCase,
        private readonly findAllFaculties: FindAllFacultiesUseCase,
        private readonly findById: FindFacultyByIdUseCase,
        private readonly softDeleteFaculty: SoftDeleteFacultyUseCase,
    ) { }

    @UseGuards(JwtGuard)
    @UseFilters(MulterExceptionFilter)
    @UseInterceptors(UploadSingleImageInterceptor('faculty-shield'))
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                name: { type: 'string', example: 'Facultad de Ingeniería' },
                shortName: { type: 'string', example: 'ING' },
                file: {
                    type: 'string',
                    format: 'binary',
                    description: 'Escudo de la facultad (PNG, JPEG, WEBP)',
                },
            },
            required: ['name', 'shortName'],
        },
    })
    @ApiOperation({ summary: 'Crear una facultad' })
    @ApiSecurity('access_token')
    @Post()
    async create(
        @Body() dto: CreateFacultyDto,
        @UploadedFile() file: Express.Multer.File
    ): Promise<ApiResponse<Faculty>> {
        const shieldImage = file ? `/uploads/faculty/${file.filename}` : undefined;
        const created = await this.createFaculty.execute({ ...dto, shieldImage });
        return new ApiResponse(created);
    }

    @UseGuards(JwtGuard)
    @UseFilters(MulterExceptionFilter)
    @UseInterceptors(UploadSingleImageInterceptor('faculty-shield'))
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                name: { type: 'string', example: 'Facultad de Ciencias Exactas' },
                shortName: { type: 'string', example: 'FCE' },
                file: {
                    type: 'string',
                    format: 'binary',
                    description: 'Nuevo escudo de la facultad (opcional)',
                },
            },
        },
    })
    @ApiOperation({ summary: 'Actualizar una facultad' })
    @ApiSecurity('access_token')
    @Patch(':shortName')
    async update(
        @Param('shortName') shortName: string,
        @Body() dto: UpdateFacultyDto,
        @UploadedFile() file: Express.Multer.File,
    ): Promise<ApiResponse<Faculty>> {
        const shieldUrl = file ? `/uploads/faculty/${file.filename}` : undefined;
        const updated = await this.updateFaculty.execute(shortName, {
            ...dto,
            ...(shieldUrl ? { shieldUrl } : {}),
        });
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
    @Get(':shortName')
    @ApiOperation({ summary: 'Obtener una facultad por nombre' })
    @ApiSecurity('access_token')
    async findOne(@Param('shortName') shortName: string): Promise<ApiResponse<Faculty>> {
        const faculty = await this.findById.execute(shortName);
        return new ApiResponse(faculty);
    }

    @UseGuards(JwtGuard)
    @Patch(':shortName/disable')
    @ApiOperation({ summary: 'Desactivar (eliminar lógicamente) una facultad' })
    @ApiSecurity('access_token')
    async softDelete(@Param('shortName') shortName: string): Promise<ApiResponse<Faculty>> {
        const deleted = await this.softDeleteFaculty.execute(shortName);
        return new ApiResponse(deleted);
    }
}
