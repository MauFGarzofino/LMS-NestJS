import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Delete,
} from '@nestjs/common';



import { QuestionOptionService } from '../../application/questionoption.services';
import { CreateQuestionOptionDto } from '../dtos/create-question-option.dto';
import { UpdateQuestionOptionDto } from '../dtos/update-question-option.dto';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { mapToGetQuestionOptionDto } from '../mappers/question-option.mapper';
import { GetQuestionOptionDto } from '../dtos/get-question-option.dto';

@ApiTags('Opciones de Pregunta')
@Controller('question-options')
export class QuestionOptionController {
  constructor(private readonly service: QuestionOptionService) {}

  @ApiOperation({ summary: 'Crear opción' })
  @Post()
  async create(
    @Body() dto: CreateQuestionOptionDto,
  ): Promise<ApiResponse<GetQuestionOptionDto>> {
    const option = await this.service.create(dto);
    return new ApiResponse(
      mapToGetQuestionOptionDto(option),
      'Opción creada correctamente',
    );
  }

  @ApiOperation({ summary: 'Obtener todas las opciones' })
  @Get()
  async findAll(): Promise<ApiResponse<GetQuestionOptionDto[]>> {
    const options = await this.service.findAll();
    return new ApiResponse(
      options.map(mapToGetQuestionOptionDto),
      'Opciones obtenidas correctamente',
    );
  }

  @ApiOperation({ summary: 'Obtener opción por ID' })
  @Get(':id')
  async findOne(
    @Param('id') id: string,
  ): Promise<ApiResponse<GetQuestionOptionDto>> {
    const option = await this.service.findOne(id);
    return new ApiResponse(
      mapToGetQuestionOptionDto(option),
      'Opción obtenida correctamente',
    );
  }

  @ApiOperation({ summary: 'Actualizar opción' })
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateQuestionOptionDto,
  ): Promise<ApiResponse<GetQuestionOptionDto>> {
    const updated = await this.service.update(id, dto);
    return new ApiResponse(
      mapToGetQuestionOptionDto(updated),
      'Opción actualizada correctamente',
    );
  }

  @ApiOperation({ summary: 'Eliminar opción' })
  @Delete(':id')
  async delete(@Param('id') id: string): Promise<ApiResponse<string>> {
    await this.service.delete(id);
    return new ApiResponse('OK', 'Opción eliminada correctamente');
  }
}
