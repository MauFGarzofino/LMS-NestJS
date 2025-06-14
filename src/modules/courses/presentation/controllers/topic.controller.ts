import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { CreateTopicDto } from '../dtos/topic/create-topic.dto';
import { UpdateTopicDto } from '../dtos/topic/updated-topic.dto';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';
import { AddTopicUseCase } from '../../application/use-cases/topic/add-topic.use-case';
import { UpdateTopicUseCase } from '../../application/use-cases/topic/update-topic.use-case';
import { RemoveTopicUseCase } from '../../application/use-cases/topic/remove-topic.use-case';
import { GetTopicDto } from '../dtos/topic/get-topic.dto';
import { mapToGetTopicDto } from '../mappers/map-to-get-topic-dto.mapper';
import { GetTopicsUseCase } from '../../application/use-cases/topic/get-topics.use-case';

@Controller('')
export class TopicController {
	constructor(
		private readonly addTopicUseCase: AddTopicUseCase,
		private readonly updateTopicUseCase: UpdateTopicUseCase,
		private readonly removeTopicUseCase: RemoveTopicUseCase,
		private readonly getTopicsUseCase: GetTopicsUseCase,
	) {}

	@ApiOperation({ summary: 'Agregar un nuevo tópico a una unidad' })
	@SwaggerApiResponse({
		status: 201,
		description: 'Tópico agregado correctamente',
	})
	@Post('/program/:programAcronym/courses/:courseSlug/units/:unitSlug/topics')
	async addTopic(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Param('unitSlug') unitSlug: string,
		@Body() dto: CreateTopicDto,
	): Promise<ApiResponse<GetTopicDto>> {
		const topic = await this.addTopicUseCase.execute({
			programAcronym,
			courseSlug,
			unitSlug,
			dto,
		});
		return new ApiResponse(mapToGetTopicDto(topic), 'Tópico agregado correctamente', 201);
	}

	@ApiOperation({ summary: 'Actualizar un tópico de una unidad' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Tópico actualizado correctamente',
	})
	@Patch('/program/:programAcronym/courses/:courseSlug/units/:unitSlug/topics/:topicSlug')
	async updateTopic(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Param('unitSlug') unitSlug: string,
		@Param('topicSlug') topicSlug: string,
		@Body() dto: UpdateTopicDto,
	): Promise<ApiResponse<GetTopicDto>> {
		const topic = await this.updateTopicUseCase.execute({
			programAcronym,
			courseSlug,
			unitSlug,
			topicSlug,
			dto,
		});

		return new ApiResponse(mapToGetTopicDto(topic), 'Tópico actualizado correctamente');
	}

	@ApiOperation({ summary: 'Eliminar un tópico de una unidad' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Tópico eliminado correctamente',
	})
	@Delete('/program/:programAcronym/courses/:courseSlug/units/:unitSlug/topics/:topicSlug')
	async removeTopic(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Param('unitSlug') unitSlug: string,
		@Param('topicSlug') topicSlug: string,
	): Promise<ApiResponse<string>> {
		await this.removeTopicUseCase.execute({
			programAcronym,
			courseSlug,
			unitSlug,
			topicSlug,
		});

		return new ApiResponse('OK', 'Tópico eliminado correctamente');
	}

	@ApiOperation({ summary: 'Listar todos los tópicos de una unidad' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Lista de tópicos obtenida correctamente',
	})
	@Get('/program/:programAcronym/courses/:courseSlug/units/:unitSlug/topics')
	async getTopics(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Param('unitSlug') unitSlug: string,
	): Promise<ApiResponse<GetTopicDto[]>> {
		const topics = await this.getTopicsUseCase.execute({
			programAcronym,
			courseSlug,
			unitSlug,
		});

		return new ApiResponse(
			topics.map((t) =>
				mapToGetTopicDto({
					...t,
					subtopics: t.subtopics.map((s) => ({ ...s })),
				}),
			),
			'Tópicos obtenidos correctamente',
		);
	}
}
