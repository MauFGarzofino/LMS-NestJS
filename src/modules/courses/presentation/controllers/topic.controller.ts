import { Body, Controller, Delete, Param, Patch, Post } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiExtraModels, ApiBody, getSchemaPath } from '@nestjs/swagger';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { GetCourseDto } from '../dtos/course/get-course.dto';
import {
	CreateTextTopicDto,
	CreateVideoTopicDto,
	CreateDownloadTopicDto,
	CreateTopicDto,
} from '../dtos/topic/create-topic.dto';
import { UpdateTopicDto } from '../dtos/topic/updated-topic.dto';
import { mapToGetCourseDto } from '../mappers/course.mapper';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';
import { AddTopicUseCase } from '../../application/use-cases/topic/add-topic.use-case';
import { UpdateTopicUseCase } from '../../application/use-cases/topic/update-topic.use-case';
import { RemoveTopicUseCase } from '../../application/use-cases/topic/remove-topic.use-case';

@Controller('courses')
export class TopicController {
	constructor(
		private readonly addTopicUseCase: AddTopicUseCase,
		private readonly updateTopicUseCase: UpdateTopicUseCase,
		private readonly removeTopicUseCase: RemoveTopicUseCase,
	) {}

	@ApiOperation({ summary: 'Agregar un nuevo tópico a una unidad' })
	@SwaggerApiResponse({
		status: 201,
		description: 'Tópico agregado correctamente',
	})
	@ApiParam({ name: 'courseId', type: String })
	@ApiParam({ name: 'unitId', type: String })
	@ApiExtraModels(CreateTextTopicDto, CreateVideoTopicDto, CreateDownloadTopicDto)
	@ApiBody({
		schema: {
			oneOf: [
				{ $ref: getSchemaPath(CreateTextTopicDto) },
				{ $ref: getSchemaPath(CreateVideoTopicDto) },
				{ $ref: getSchemaPath(CreateDownloadTopicDto) },
			],
		},
		examples: {
			text: {
				summary: 'Tópico tipo texto',
				value: {
					title: 'Definición de algoritmo',
					type: 'texto',
					completionType: 'automatic',
					content: 'Un algoritmo es una secuencia de pasos...',
				},
			},
			video: {
				summary: 'Tópico tipo video',
				value: {
					title: 'Video introductorio',
					type: 'video',
					completionType: 'automatic',
					videoUrl: 'https://youtube.com/watch?v=abc123',
				},
			},
			download: {
				summary: 'Tópico tipo descarga',
				value: {
					title: 'Material de lectura',
					type: 'download',
					completionType: 'download',
					downloadUrl: 'https://misitio.com/files/introduccion.pdf',
				},
			},
			quiz: {
				summary: 'Tópico tipo quiz',
				value: {
					title: 'Prueba de comprensión',
					type: 'quiz',
					completionType: 'quiz',
				},
			},
		},
	})
	@Post(':courseId/units/:unitId/topics')
	async addTopic(
		@Param('courseId') courseId: string,
		@Param('unitId') unitId: string,
		@Body() dto: CreateTopicDto,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.addTopicUseCase.execute(courseId, unitId, dto);
		return new ApiResponse(mapToGetCourseDto(course), 'Tópico agregado correctamente');
	}

	@ApiOperation({ summary: 'Actualizar un tópico de una unidad' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Tópico actualizado correctamente',
	})
	@ApiParam({ name: 'courseId', type: String })
	@ApiParam({ name: 'unitId', type: String })
	@ApiParam({ name: 'topicId', type: String })
	@ApiBody({
		schema: {},
		examples: {
			text: {
				summary: 'Actualizar tópico tipo texto',
				value: {
					title: 'Definición ajustada de algoritmo',
					type: 'texto',
					content: 'Un algoritmo es una serie de pasos definidos...',
				},
			},
			video: {
				summary: 'Actualizar tópico tipo video',
				value: {
					title: 'Video actualizado',
					type: 'video',
					videoUrl: 'https://nuevodominio.com/nuevo-video.mp4',
				},
			},
			download: {
				summary: 'Actualizar tópico tipo descarga',
				value: {
					title: 'Lectura complementaria',
					type: 'download',
					downloadUrl: 'https://archivos.com/nuevo-material.pdf',
				},
			},
			quiz: {
				summary: 'Actualizar tópico tipo quiz',
				value: {
					title: 'Nuevo título del quiz',
					type: 'quiz',
				},
			},
		},
	})
	@Patch(':courseId/units/:unitId/topics/:topicId')
	async updateTopic(
		@Param('courseId') courseId: string,
		@Param('unitId') unitId: string,
		@Param('topicId') topicId: string,
		@Body() dto: UpdateTopicDto,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.updateTopicUseCase.execute(courseId, unitId, topicId, dto);
		return new ApiResponse(mapToGetCourseDto(course), 'Tópico actualizado correctamente');
	}

	@ApiOperation({ summary: 'Eliminar un tópico de una unidad' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Tópico eliminado correctamente',
	})
	@ApiParam({ name: 'courseId', type: String })
	@ApiParam({ name: 'unitId', type: String })
	@ApiParam({ name: 'topicId', type: String })
	@Delete(':courseId/units/:unitId/topics/:topicId')
	async removeTopic(
		@Param('courseId') courseId: string,
		@Param('unitId') unitId: string,
		@Param('topicId') topicId: string,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.removeTopicUseCase.execute(courseId, unitId, topicId);
		return new ApiResponse(mapToGetCourseDto(course), 'Tópico eliminado correctamente');
	}
}
