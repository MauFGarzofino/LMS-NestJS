import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Patch,
  Delete,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';

import { JwtGuard } from 'src/modules/auth/infrastructure/guards/jwt.guard';
import { RequestWithUser } from 'src/utils/types/request-with-user';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';

import { TopicProgressService } from '../../application/topic-progress.service';
import {
  CreateTopicProgressDto
} from '../dtos/create-topic-progress.dto';
import { UpdateTopicProgressDto } from '../dtos/update-topic-progress.dto';
import { TopicProgressResponseDto } from '../dtos/topic-progress-response.dto';
import { mapToTopicProgressResponseDto } from '../mappers/topic-progress.mapper';

@ApiTags('TopicProgress')
@Controller('topic-progress')
@UseGuards(JwtGuard)
export class TopicProgressController {
  constructor(private readonly topicProgressService: TopicProgressService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener todos los progresos de topics' })
  @SwaggerApiResponse({
    status: 200,
    description: 'Lista de TopicProgress',
    type: [TopicProgressResponseDto],
  })
  async findAll(): Promise<ApiResponse<TopicProgressResponseDto[]>> {
    const topics = await this.topicProgressService.findAll();
    const dtos = topics.results.map(mapToTopicProgressResponseDto);
    return new ApiResponse(dtos, 'Topics obtenidos correctamente');
  }

  @Get(':topicId')
  @ApiOperation({ summary: 'Obtener un progreso de topic por topicId' })
  @ApiParam({
    name: 'topicId',
    example: 'ABCDE_TOPIC_1234567890',
    description: 'ID personalizado del topic',
  })
  @SwaggerApiResponse({
    status: 200,
    description: 'TopicProgress encontrado',
    type: TopicProgressResponseDto,
  })
  async findOne(
    @Param('topicId') topicId: string,
  ): Promise<ApiResponse<TopicProgressResponseDto>> {
    const topic = await this.topicProgressService.findOne(topicId);
    const dto = mapToTopicProgressResponseDto(topic);
    return new ApiResponse(dto, 'Topic obtenido correctamente');
  }

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo progreso de topic' })
  @ApiBody({ type: CreateTopicProgressDto })
  @SwaggerApiResponse({
    status: 201,
    description: 'TopicProgress creado',
    type: TopicProgressResponseDto,
  })
  async create(
    @Body() dto: CreateTopicProgressDto,
  ): Promise<ApiResponse<TopicProgressResponseDto>> {
    const topic = await this.topicProgressService.create(dto);
    const responseDto = mapToTopicProgressResponseDto(topic);
    return new ApiResponse(responseDto, 'Topic creado correctamente');
  }

  @Patch(':topicId')
  @ApiOperation({ summary: 'Actualizar un progreso de topic' })
  @ApiParam({
    name: 'topicId',
    example: 'ABCDE_TOPIC_1234567890',
    description: 'ID personalizado del topic',
  })
  @ApiBody({ type: UpdateTopicProgressDto })
  @SwaggerApiResponse({
    status: 200,
    description: 'TopicProgress actualizado',
    type: TopicProgressResponseDto,
  })
  async update(
    @Param('topicId') topicId: string,
    @Body() dto: UpdateTopicProgressDto,
  ): Promise<ApiResponse<TopicProgressResponseDto>> {
    const updated = await this.topicProgressService.update(topicId, dto);
    const responseDto = mapToTopicProgressResponseDto(updated);
    return new ApiResponse(responseDto, 'Topic actualizado correctamente');
  }

  @Delete(':topicId')
  @ApiOperation({ summary: 'Eliminar un progreso de topic' })
  @ApiParam({
    name: 'topicId',
    example: 'ABCDE_TOPIC_1234567890',
    description: 'ID personalizado del topic',
  })
  @SwaggerApiResponse({
    status: 200,
    description: 'TopicProgress eliminado',
    type: TopicProgressResponseDto,
  })
  async delete(
    @Param('topicId') topicId: string,
  ): Promise<ApiResponse<TopicProgressResponseDto>> {
    const deleted = await this.topicProgressService.delete(topicId);
    const responseDto = mapToTopicProgressResponseDto(deleted);
    return new ApiResponse(responseDto, 'Topic eliminado correctamente');
  }
}
