import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  HttpCode,
  HttpStatus,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse as SwaggerResponse,
} from '@nestjs/swagger';
import { SubtopicService } from '../../application/subtopic.service';
import { CreateSubtopicDto } from '../dtos/create-subtopic.dto';
import { UpdateSubtopicDto } from '../dtos/update-subtopic.dto';
import { GetSubtopicDto } from '../dtos/get-subtopic.dto';
import { mapToGetSubtopicDto } from '../mappers/subtopic.mapper';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';

@ApiTags('Subtopics')
@Controller('subtopics')
export class SubtopicController {
  constructor(private readonly subtopicService: SubtopicService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo subtópico' })
  @SwaggerResponse({ status: 201, description: 'Subtópico creado exitosamente' })
  async create(
    @Body() dto: CreateSubtopicDto,
  ): Promise<ApiResponse<GetSubtopicDto>> {
    const subtopic = await this.subtopicService.create(dto);
    return new ApiResponse(
      mapToGetSubtopicDto(subtopic),
      'Subtópico creado exitosamente',
    );
  }

  @Get('/topic/:topicId')
  @ApiOperation({ summary: 'Listar subtópicos de un tópico específico' })
  async findByTopic(
    @Param('topicId', ParseUUIDPipe) topicId: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ): Promise<ApiResponse<GetSubtopicDto[]>> {
    const { results } = await this.subtopicService.findByTopicId(
      topicId,
      +page,
      +limit,
    );
    return new ApiResponse(
      results.map(mapToGetSubtopicDto),
      'Subtópicos obtenidos correctamente',
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un subtópico por ID' })
  async findOne(
    @Param('id') id: string,
  ): Promise<ApiResponse<GetSubtopicDto>> {
    const subtopic = await this.subtopicService.findOne(id);
    return new ApiResponse(mapToGetSubtopicDto(subtopic), 'Subtópico encontrado');
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un subtópico por ID' })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateSubtopicDto,
  ): Promise<ApiResponse<GetSubtopicDto>> {
    const updated = await this.subtopicService.update(id, dto);
    return new ApiResponse(mapToGetSubtopicDto(updated), 'Subtópico actualizado');
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un subtópico por ID' })
  async delete(@Param('id') id: string): Promise<void> {
    await this.subtopicService.delete(id);
  }
}