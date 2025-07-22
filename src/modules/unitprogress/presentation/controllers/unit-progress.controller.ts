// src/module/unitprogress/presentation/controllers/unit-progress.controller.ts

import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { ApiOperation, ApiTags, ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';

import { UnitProgressService } from '../../application/unit-progress.service';
import { JwtGuard } from 'src/modules/auth/infrastructure/guards/jwt.guard';
import { RequestWithUser } from 'src/utils/types/request-with-user';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';

import { CreateUnitProgressDto } from '../dtos/create-unit-progress.dto';
import { UpdateUnitProgressDto } from '../dtos/update-unit-progress.dto';
import { mapToUnitProgressResponseDto } from '../mappers/unit-progress.mapper';
import { UnitProgressResponseDto } from '../dtos/unit-progress-response.dto';

@ApiTags('unit-progress')
@Controller('unit-progress')
export class UnitProgressController {
  constructor(private readonly unitProgressService: UnitProgressService) {}

  @UseGuards(JwtGuard)
  @Get()
  @ApiOperation({ summary: 'Obtener todos los progresos de unidades paginados' })
  @SwaggerApiResponse({ status: 200, description: 'Lista de progresos de unidades obtenida correctamente' })
  async findAll(
    @Req() req: RequestWithUser,
    // opcional: puedes agregar query params para paginación aquí si quieres
  ): Promise<ApiResponse<UnitProgressResponseDto[]>> {
    const progresses = await this.unitProgressService.findAll(1, 10);
    return new ApiResponse(
      progresses.results.map(mapToUnitProgressResponseDto),
      'Progresos de unidades obtenidos correctamente',
      progresses.totalCount,
    );
  }

  @UseGuards(JwtGuard)
  @Get(':unitId')
  @ApiOperation({ summary: 'Obtener progreso de unidad por unit_id' })
  @SwaggerApiResponse({ status: 200, description: 'Progreso de unidad obtenido correctamente' })
  async findOne(
    @Param('unitId') unitId: string,
  ): Promise<ApiResponse<UnitProgressResponseDto>> {
    const progress = await this.unitProgressService.findOne(unitId);
    return new ApiResponse(mapToUnitProgressResponseDto(progress), 'Progreso de unidad obtenido correctamente');
  }

  @UseGuards(JwtGuard)
  @Post()
  @ApiOperation({ summary: 'Crear un nuevo progreso de unidad' })
  @SwaggerApiResponse({ status: 201, description: 'Progreso de unidad creado correctamente' })
  async create(
    @Body() dto: CreateUnitProgressDto,
  ): Promise<ApiResponse<UnitProgressResponseDto>> {
    const progress = await this.unitProgressService.create(dto);
    return new ApiResponse(mapToUnitProgressResponseDto(progress), 'Progreso de unidad creado correctamente');
  }

  @UseGuards(JwtGuard)
  @Put(':unitId')
  @ApiOperation({ summary: 'Actualizar progreso de unidad existente' })
  @SwaggerApiResponse({ status: 200, description: 'Progreso de unidad actualizado correctamente' })
  async update(
    @Param('unitId') unitId: string,
    @Body() dto: UpdateUnitProgressDto,
  ): Promise<ApiResponse<UnitProgressResponseDto>> {
    const progress = await this.unitProgressService.update(unitId, dto);
    return new ApiResponse(mapToUnitProgressResponseDto(progress), 'Progreso de unidad actualizado correctamente');
  }

  @UseGuards(JwtGuard)
  @Delete(':unitId')
  @ApiOperation({ summary: 'Eliminar progreso de unidad' })
  @SwaggerApiResponse({ status: 200, description: 'Progreso de unidad eliminado correctamente' })
  async delete(
    @Param('unitId') unitId: string,
  ): Promise<ApiResponse<null>> {
    await this.unitProgressService.delete(unitId);
    return new ApiResponse(null, 'Progreso de unidad eliminado correctamente');
  }
}
