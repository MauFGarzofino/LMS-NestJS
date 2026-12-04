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
} from '@nestjs/common';
import { ApiOperation, ApiResponse as SwaggerResponse, ApiTags } from '@nestjs/swagger';
import { QuestionService } from '../../application/question.service';
import { CreateQuestionDto } from '../dtos/create-question.dto';
import { UpdateQuestionDto } from '../dtos/update-question.dto';
import { GetQuestionDto } from '../dtos/get-question.dto';
import { mapToGetQuestionDto } from '../mappers/question.mapper';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';

@ApiTags('Questions')
@Controller('questions')
export class QuestionController {
    constructor(private readonly questionService: QuestionService) { }

    @Post()
    @ApiOperation({ summary: 'Crear nueva pregunta' })
    @SwaggerResponse({ status: 201, description: 'Pregunta creada exitosamente' })
    async create(
        @Body() dto: CreateQuestionDto,
    ): Promise<ApiResponse<GetQuestionDto>> {
        const question = await this.questionService.create(dto);
        return new ApiResponse(mapToGetQuestionDto(question), 'Pregunta creada exitosamente');
    }

    @Get()
    @ApiOperation({ summary: 'Listar preguntas paginadas' })
    @SwaggerResponse({ status: 200, description: 'Listado de preguntas' })
    async findAll(
        @Query('page') page = 1,
        @Query('limit') limit = 10,
    ): Promise<ApiResponse<GetQuestionDto[]>> {
        const { results } = await this.questionService.findAll(+page, +limit);
        return new ApiResponse(
            results.map(mapToGetQuestionDto),
            'Preguntas obtenidas correctamente',
        );
    }

    @Get(':id')
    @ApiOperation({ summary: 'Obtener pregunta por ID' })
    @SwaggerResponse({ status: 200, description: 'Pregunta encontrada' })
    async findOne(
        @Param('id') id: string,
    ): Promise<ApiResponse<GetQuestionDto>> {
        const question = await this.questionService.findOne(id);
        return new ApiResponse(mapToGetQuestionDto(question), 'Pregunta encontrada');
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Actualizar pregunta por ID' })
    @SwaggerResponse({ status: 200, description: 'Pregunta actualizada' })
    async update(
        @Param('id') id: string,
        @Body() dto: UpdateQuestionDto,
    ): Promise<ApiResponse<GetQuestionDto>> {
        const updated = await this.questionService.update(id, dto);
        return new ApiResponse(mapToGetQuestionDto(updated), 'Pregunta actualizada');
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Eliminar pregunta por ID' })
    async delete(@Param('id') id: string): Promise<void> {
        await this.questionService.delete(id);
    }
}
