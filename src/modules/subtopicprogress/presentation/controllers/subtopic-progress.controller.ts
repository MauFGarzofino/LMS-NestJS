import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Patch,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiBody, getSchemaPath, ApiTags } from '@nestjs/swagger';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';

import { JwtGuard } from 'src/modules/auth/infrastructure/guards/jwt.guard';
import { RequestWithUser } from 'src/utils/types/request-with-user';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';

import { SubtopicProgressService } from '../../application/subtopic-progress.services';
import { SubtopicProgressResponseDto } from '../dtos/subtopic-progress-response.dto';
import { CreateSubtopicProgressDto } from '../dtos/create-subtopic-progress.dto';
import { UpdateSubtopicProgressDto } from '../dtos/update-subtopic-progress.dto';

import { AutomaticCompletionPayloadDto } from '../dtos/subtopic/automatic-completion.dto.';
import { DownloadCompletionPayloadDto } from '../dtos/subtopic/download-completion.dto';
import { QuizCompletionPayloadDto } from '../dtos/subtopic/quiz-completion.dto';

import { mapToSubtopicProgressResponseDto } from '../mappers/subtopic-progress.mapper';

@ApiTags('SubtopicProgress')
@Controller('subtopic-progress')
@UseGuards(JwtGuard)
export class SubtopicProgressController {
  constructor(private readonly subtopicProgressService: SubtopicProgressService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un progreso para un subtópico' })
  @SwaggerApiResponse({ status: 201, description: 'Progreso creado correctamente', type: SubtopicProgressResponseDto })
  async create(
    @Body() dto: CreateSubtopicProgressDto,
    @Req() req: RequestWithUser,
  ): Promise<ApiResponse<SubtopicProgressResponseDto>> {
    const newProgress = await this.subtopicProgressService.createProgress(req.user.sub, dto);
    const dtoResponse = mapToSubtopicProgressResponseDto(newProgress);
    return new ApiResponse(dtoResponse, 'Progreso creado correctamente');
  }

  @Get(':subtopicId')
  @ApiOperation({ summary: 'Obtener progreso de un subtópico específico' })
  @ApiParam({ name: 'subtopicId', example: 'ABCDE_SUBTOPICO_KLMNOPQRST' })
  @SwaggerApiResponse({ status: 200, description: 'Progreso encontrado', type: SubtopicProgressResponseDto })
  async getProgress(
    @Param('subtopicId') subtopicId: string,
    @Req() req: RequestWithUser,
  ): Promise<ApiResponse<SubtopicProgressResponseDto>> {
    const progress = await this.subtopicProgressService.getProgress(req.user.sub, subtopicId);
    const dtoResponse = mapToSubtopicProgressResponseDto(progress);
    return new ApiResponse(dtoResponse, 'Progreso del subtópico obtenido correctamente');
  }

  @Patch(':subtopicId')
  @ApiOperation({ summary: 'Actualizar progreso de un subtópico' })
  @SwaggerApiResponse({ status: 200, description: 'Progreso actualizado correctamente', type: SubtopicProgressResponseDto })
  async update(
    @Param('subtopicId') subtopicId: string,
    @Body() dto: UpdateSubtopicProgressDto,
    @Req() req: RequestWithUser,
  ): Promise<ApiResponse<SubtopicProgressResponseDto>> {
    const updated = await this.subtopicProgressService.updateProgress(req.user.sub, subtopicId, dto);
    const dtoResponse = mapToSubtopicProgressResponseDto(updated);
    return new ApiResponse(dtoResponse, 'Progreso actualizado correctamente');
  }

  @Post(':subtopicId/complete')
  @ApiOperation({ summary: 'Completar un subtópico según su tipo' })
  @ApiParam({ name: 'subtopicId', example: 'ABCDE_SUBTOPICO_KLMNOPQRST' })
  @ApiBody({
    schema: {
      oneOf: [
        { $ref: getSchemaPath(AutomaticCompletionPayloadDto) },
        { $ref: getSchemaPath(DownloadCompletionPayloadDto) },
        { $ref: getSchemaPath(QuizCompletionPayloadDto) },
      ],
    },
    examples: {
      automatic: { summary: 'Completar automático', value: {} },
      download: {
        summary: 'Completar con descarga',
        value: { payload: { downloadUrl: 'https://servidor.com/material.pdf' } },
      },
      quiz: {
        summary: 'Completar con quiz',
        value: { payload: { score: 90 } },
      },
    },
  })
  @SwaggerApiResponse({ status: 200, description: 'Subtópico completado correctamente', type: SubtopicProgressResponseDto })
  async complete(
    @Param('subtopicId') subtopicId: string,
    @Body('payload') payload: any,
    @Req() req: RequestWithUser,
  ): Promise<ApiResponse<SubtopicProgressResponseDto>> {
    const completed = await this.subtopicProgressService.completeSubtopic(req.user.sub, subtopicId, payload);
    const dtoResponse = mapToSubtopicProgressResponseDto(completed);
    return new ApiResponse(dtoResponse, 'Subtópico completado correctamente');
  }
}
