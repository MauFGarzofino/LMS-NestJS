import { Body, Controller, Delete, Get, InternalServerErrorException, Param, Patch, Post } from '@nestjs/common';
import { AddSubtopicUseCase } from '../../application/use-cases/subtopic/add-subtopic.use-case';
import { ApiBody, ApiOperation, getSchemaPath, ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { CreateSubtopicDto } from '../dtos/subtopic/create-subtopic.dto';
import { GetSubtopicDto } from '../dtos/subtopic/get-subtopic.dto';
import { mapToGetSubtopicDto } from '../mappers/map-to-get-subtopic-dto.mapper';
import { UpdateSubtopicUseCase } from '../../application/use-cases/subtopic/update-subtopic.use-case';
import { UpdateSubtopicDto } from '../dtos/subtopic/update-suptopic.dto';
import { RemoveSubtopicUseCase } from '../../application/use-cases/subtopic/remote-subtopic.use-case';
import { GetSubtopicsUseCase } from '../../application/use-cases/subtopic/get-subtopic.use-case';

@Controller('')
export class SubtopicController {
	constructor(
		private readonly addSubtopicUseCase: AddSubtopicUseCase,
		private readonly updateSubtopicUseCase: UpdateSubtopicUseCase,
		private readonly removeSubtopicUseCase: RemoveSubtopicUseCase,
		private readonly getSubtopicsUseCase: GetSubtopicsUseCase,
	) {}

	@ApiOperation({ summary: 'Listar todos los tópicos de una unidad' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Lista de tópicos obtenida correctamente',
	})
	@Get('/program/:programAcronym/courses/:courseSlug/units/:unitSlug/topics/:topicSlug/subtopics')
	async getSubTopics(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Param('unitSlug') unitSlug: string,
		@Param('topicSlug') topicSlug: string,
	): Promise<ApiResponse<GetSubtopicDto[]>> {
		const subtopics = await this.getSubtopicsUseCase.execute({
			programAcronym,
			courseSlug,
			unitSlug,
			topicSlug,
		});

		return new ApiResponse(
			subtopics.map((t) => mapToGetSubtopicDto(t)),
			'Subtópicos obtenidos correctamente',
		);
	}

	@ApiOperation({ summary: 'Agregar un subtópico a un tópico' })
	@SwaggerApiResponse({
		status: 201,
		description: 'Subtópico agregado correctamente',
	})
	@ApiBody({
		schema: {
			oneOf: [{ $ref: getSchemaPath(CreateSubtopicDto) }],
		},
		examples: {
			text: {
				summary: 'Tópico tipo texto',
				value: {
					title: 'Documental sobre la cultura boliviana',
					type: 'text',
					completionType: 'automatic',
					content: 'Contenido en formato texto...',
				},
			},
			quiz: {
				summary: 'Tópico tipo quiz',
				value: {
					title: 'Prueba de comprensión',
					type: 'quiz',
					completionType: 'quiz',
					quiz: [
						{
							title: 'Pregunta 1',
							questionText: '¿Cuál es la capital de Bolivia?',
							options: [
								{ text: 'La Paz', isCorrect: false },
								{ text: 'Santa Cruz', isCorrect: false },
								{ text: 'Cochabamba', isCorrect: false },
								{ text: 'Sucre', isCorrect: true },
							],
						},
					],
				},
			},
			video: {
				summary: 'Tópico tipo video',
				value: {
					title: 'Funciones unidad 1',
					type: 'video',
					completionType: 'automatic',
					videoUrl: 'https://ejemplo.com',
				},
			},
			download: {
				summary: 'Tópico tipo download',
				value: {
					title: 'Recurso del tópico 1',
					type: 'download',
					completionType: 'automatic',
					downloadUrl: 'https://ejemplo.com',
				},
			},
		},
	})
	@Post('/program/:programAcronym/courses/:courseSlug/units/:unitSlug/topics/:topicSlug/subtopics')
	async addSubtopic(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Param('unitSlug') unitSlug: string,
		@Param('topicSlug') topicSlug: string,
		@Body() dto: CreateSubtopicDto,
	): Promise<ApiResponse<GetSubtopicDto>> {
		const subtopic = await this.addSubtopicUseCase.execute({
			programAcronym,
			courseSlug,
			unitSlug,
			topicSlug,
			dto,
		});

		return new ApiResponse(mapToGetSubtopicDto(subtopic), 'Subtópico agregado correctamente');
	}

	@Patch('/program/:programAcronym/courses/:courseSlug/units/:unitSlug/topics/:topicSlug/subtopics/:subtopicSlug')
	@ApiOperation({ summary: 'Actualizar un subtópico existente por slug' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Subtópico actualizado correctamente',
	})
	@ApiBody({
		schema: {
			oneOf: [{ $ref: getSchemaPath(CreateSubtopicDto) }],
		},
		examples: {
			quiz: {
				summary: 'Tópico tipo quiz',
				value: {
					title: 'Prueba de comprensión',
					type: 'quiz',
					completionType: 'quiz',
					quiz: [
						{
							title: 'Pregunta 1',
							questionText: '¿Cuál es la capital de Bolivia?',
							options: [
								{ text: 'La Paz', isCorrect: false },
								{ text: 'Santa Cruz', isCorrect: false },
								{ text: 'Cochabamba', isCorrect: false },
								{ text: 'Sucre', isCorrect: true },
							],
						},
					],
				},
			},
		},
	})
	async updateSubtopic(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Param('unitSlug') unitSlug: string,
		@Param('topicSlug') topicSlug: string,
		@Param('subtopicSlug') subtopicSlug: string,
		@Body() dto: UpdateSubtopicDto,
	): Promise<ApiResponse<GetSubtopicDto>> {
		const subtopic = await this.updateSubtopicUseCase.execute({
			programAcronym,
			courseSlug,
			unitSlug,
			topicSlug,
			subtopicSlug,
			dto,
		});

		return new ApiResponse(mapToGetSubtopicDto(subtopic), 'Subtópico actualizado correctamente');
	}

	@ApiOperation({ summary: 'Eliminar un tópico de una unidad' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Tópico eliminado correctamente',
	})
	@Delete('/program/:programAcronym/courses/:courseSlug/units/:unitSlug/topics/:topicSlug/subtopics/:subtopicSlug')
	async removeTopic(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Param('unitSlug') unitSlug: string,
		@Param('topicSlug') topicSlug: string,
		@Param('subtopicSlug') subtopicSlug: string,
	): Promise<ApiResponse<string>> {
		await this.removeSubtopicUseCase.execute({
			programAcronym,
			courseSlug,
			unitSlug,
			topicSlug,
			subtopicSlug,
		});

		return new ApiResponse('OK', 'Subtópico eliminado correctamente');
	}
}
