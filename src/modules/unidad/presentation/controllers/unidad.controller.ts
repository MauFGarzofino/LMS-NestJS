import { Controller, Get, Post, Patch, Delete, Param, Body, Query, HttpCode, HttpStatus, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { UnidadService } from '../../application/unidad.service';
import { CreateUnidadDto } from '../dtos/create-unidad.dto';
import { UpdateUnidadDto } from '../dtos/update-unidad.dto';
import { GetUnidadDto } from '../dtos/get-unidad.dto';
import { mapToGetUnidadDto } from '../mappers/unidad.mapper';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';

@ApiTags('Unidades')
@Controller('unidades')
export class UnidadController {
  constructor(private readonly unidadService: UnidadService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva unidad' })
  async create(@Body() dto: CreateUnidadDto): Promise<ApiResponse<GetUnidadDto>> {
    const unidad = await this.unidadService.create(dto);
    return new ApiResponse(mapToGetUnidadDto(unidad), 'Unidad creada exitosamente');
  }

  @Get('/course/:courseId')
  @ApiOperation({ summary: 'Listar unidades de un curso' })
  async findByCourseId(
    @Param('courseId', ParseUUIDPipe) courseId: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ): Promise<ApiResponse<GetUnidadDto[]>> {
    const { results } = await this.unidadService.findByCourseId(courseId, +page, +limit);
    return new ApiResponse(results.map(mapToGetUnidadDto), 'Unidades obtenidas');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una unidad por ID' })
  async findOne(@Param('id') id: string): Promise<ApiResponse<GetUnidadDto>> {
    const unidad = await this.unidadService.findOne(id);
    return new ApiResponse(mapToGetUnidadDto(unidad), 'Unidad encontrada');
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una unidad' })
  async update(@Param('id') id: string, @Body() dto: UpdateUnidadDto): Promise<ApiResponse<GetUnidadDto>> {
    const updated = await this.unidadService.update(id, dto);
    return new ApiResponse(mapToGetUnidadDto(updated), 'Unidad actualizada');
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar una unidad' })
  async delete(@Param('id') id: string): Promise<void> {
    await this.unidadService.delete(id);
  }
}