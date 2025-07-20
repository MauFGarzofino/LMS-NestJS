import { Controller, Get, Post, Patch, Delete, Param, Body, Query, HttpCode, HttpStatus, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { TopicService } from '../../application/topic.service';
import { CreateTopicDto } from '../dtos/create-topic.dto';
import { UpdateTopicDto } from '../dtos/update-topic.dto';
import { GetTopicDto } from '../dtos/get-topic.dto';
import { mapToGetTopicDto } from '../mappers/topic.mapper';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';

@ApiTags('Topics')
@Controller('topics')
export class TopicController {
  constructor(private readonly topicService: TopicService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo tópico' })
  async create(@Body() dto: CreateTopicDto): Promise<ApiResponse<GetTopicDto>> {
    const topic = await this.topicService.create(dto);
    return new ApiResponse(mapToGetTopicDto(topic), 'Tópico creado exitosamente');
  }

  @Get('/unidad/:unidadId')
  @ApiOperation({ summary: 'Listar tópicos de una unidad' })
  async findByUnidadId(
    @Param('unidadId', ParseUUIDPipe) unidadId: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ): Promise<ApiResponse<GetTopicDto[]>> {
    const { results } = await this.topicService.findByUnidadId(unidadId, +page, +limit);
    return new ApiResponse(results.map(mapToGetTopicDto), 'Tópicos obtenidos');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un tópico por ID' })
  async findOne(@Param('id') id: string): Promise<ApiResponse<GetTopicDto>> {
    const topic = await this.topicService.findOne(id);
    return new ApiResponse(mapToGetTopicDto(topic), 'Tópico encontrado');
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un tópico' })
  async update(@Param('id') id: string, @Body() dto: UpdateTopicDto): Promise<ApiResponse<GetTopicDto>> {
    const updated = await this.topicService.update(id, dto);
    return new ApiResponse(mapToGetTopicDto(updated), 'Tópico actualizado');
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un tópico' })
  async delete(@Param('id') id: string): Promise<void> {
    await this.topicService.delete(id);
  }
}