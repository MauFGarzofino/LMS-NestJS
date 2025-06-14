import { Body, Controller, Delete, Get, HttpStatus, Param, Patch, Post } from '@nestjs/common';
import { AddQuizUseCase } from '../../application/use-cases/quiz/add-quiz.use-case';
import { FindQuizByIdUseCase } from '../../application/use-cases/quiz/find-quiz-by-id.use-case';
import { ApiOperation, ApiParam } from '@nestjs/swagger';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { PublicQuiz, Quiz } from '../../domain/entities/quiz.entity';
import { CreateQuizDto } from '../dtos/quiz/create-quiz.dto';
import { UpdateQuizDto } from '../dtos/quiz/update-quiz.dto';
import { FindPublicQuizByIdUseCase } from '../../application/use-cases/quiz/find-public-quiz-by-id.use-case';
import { UpdateQuizUseCase } from '../../application/use-cases/quiz/update-quize.use-case';
import { DeleteQuizUseCase } from '../../application/use-cases/quiz/delete-quiz.use-case';

@Controller('courses')
export class QuizController {
	constructor(
		private readonly addQuizUseCase: AddQuizUseCase,
		private readonly findQuizByIdUseCase: FindQuizByIdUseCase,
		private readonly findPublicQuizUseCase: FindPublicQuizByIdUseCase,
		private readonly updateQuizUseCase: UpdateQuizUseCase,
		private readonly deleteQuizUseCase: DeleteQuizUseCase,
	) {}

	// @ApiOperation({ summary: 'Crear un quiz y asignarlo a un tópico' })
	// @SwaggerApiResponse({ status: 201, description: 'Quiz creado y asignado correctamente' })
	// @ApiParam({ name: 'courseId', type: String })
	// @ApiParam({ name: 'unitId', type: String })
	// @ApiParam({ name: 'topicId', type: String })
	// @Post(':courseId/units/:unitId/topics/:topicId/quiz')
	// async createAndAssignQuiz(
	// 	@Param('courseId') courseId: string,
	// 	@Param('unitId') unitId: string,
	// 	@Param('topicId') topicId: string,
	// 	@Body() dto: CreateQuizDto,
	// ): Promise<ApiResponse<Quiz>> {
	// 	const quiz = await this.addQuizUseCase.execute(courseId, unitId, topicId, new Quiz(dto));

	// 	return new ApiResponse(quiz, 'Quiz creado y asignado correctamente', HttpStatus.CREATED);
	// }

	// @ApiOperation({ summary: 'Obtener un quiz por su ID' })
	// @SwaggerApiResponse({ status: 200, description: 'Quiz encontrado correctamente' })
	// @SwaggerApiResponse({ status: 400, description: 'ID inválido' })
	// @SwaggerApiResponse({ status: 404, description: 'Quiz no encontrado' })
	// @ApiParam({ name: 'id', type: String, description: 'ID del quiz' })
	// @Get('/quiz/:id')
	// async findById(@Param('id') id: string): Promise<ApiResponse<Quiz | null>> {
	// 	const quiz = await this.findQuizByIdUseCase.execute(id);
	// 	return new ApiResponse(quiz, 'Quiz encontrado correctamente');
	// }

	// @ApiOperation({ summary: 'Obtener un quiz sin respuestas correctas (público)' })
	// @SwaggerApiResponse({ status: 200, description: 'Quiz público obtenido correctamente' })
	// @SwaggerApiResponse({ status: 400, description: 'ID inválido' })
	// @SwaggerApiResponse({ status: 404, description: 'Quiz no encontrado' })
	// @ApiParam({ name: 'id', type: String, description: 'ID del quiz' })
	// @Get(':id/public')
	// async findPublic(@Param('id') id: string): Promise<ApiResponse<PublicQuiz | null>> {
	// 	const quiz = await this.findPublicQuizUseCase.execute(id);
	// 	return new ApiResponse(quiz, 'Quiz público obtenido correctamente');
	// }

	// @ApiOperation({ summary: 'Actualizar un quiz' })
	// @SwaggerApiResponse({ status: 200, description: 'Quiz actualizado correctamente' })
	// @SwaggerApiResponse({ status: 400, description: 'ID inválido o datos erróneos' })
	// @SwaggerApiResponse({ status: 404, description: 'Quiz no encontrado' })
	// @ApiParam({ name: 'id', type: String })
	// @Patch('quiz/:id')
	// async update(@Param('id') id: string, @Body() dto: UpdateQuizDto): Promise<ApiResponse<Quiz | null>> {
	// 	const updated = await this.updateQuizUseCase.execute(id, dto);
	// 	return new ApiResponse(updated, 'Quiz actualizado correctamente');
	// }

	// @ApiOperation({ summary: 'Eliminar un quiz' })
	// @SwaggerApiResponse({ status: 200, description: 'Quiz eliminado correctamente' })
	// @SwaggerApiResponse({ status: 400, description: 'ID inválido' })
	// @ApiParam({ name: 'id', type: String })
	// @Delete('quiz/:id')
	// async remove(
	// 	@Param('courseId') courseId: string,
	// 	@Param('unitId') unitId: string,
	// 	@Param('topicId') topicId: string,
	// 	@Param('id') id: string,
	// ): Promise<ApiResponse<null>> {
	// 	await this.deleteQuizUseCase.execute(id, courseId, unitId, topicId);
	// 	return new ApiResponse(null, 'Quiz eliminado correctamente', HttpStatus.OK);
	// }
}
