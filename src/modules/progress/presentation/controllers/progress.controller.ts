import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { EnrollStudentUseCase } from '../../application/use-cases/progress/enrollment-student.use-case';
import { EnrollInCourseDto } from '../dtos/enroll-in-course.dto';
import { ProgressResponseDto } from '../dtos/progress-response.dto';
import { JwtGuard } from 'src/modules/auth/infrastructure/guards/jwt.guard';
import { RequestWithUser } from 'src/utils/types/request-with-user';
import { mapToDto } from 'src/utils/map-to-dto';
import { ApiOperation, ApiParam, ApiBody, getSchemaPath } from '@nestjs/swagger';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';
import { CompleteSubtopicUseCase } from '../../application/use-cases/subtopic/complete-subtopic.use-case';
import { mapToProgressResponseDto } from '../mappers/progress.mapper';
import { GetProgressByUserAndCourseUseCase } from '../../application/use-cases/progress/get-progress-by-user-and-course.use-case';
import { GetAllProgressesByUserUseCase } from '../../application/use-cases/progress/get-all-progresses-by-user.use-case';
import { AutomaticCompletionPayloadDto } from '../dtos/subtopic/automatic-completion.dto.';
import { DownloadCompletionPayloadDto } from '../dtos/subtopic/download-completion.dto';
import { QuizCompletionPayloadDto } from '../dtos/subtopic/quiz-completion.dto';
import { SidebarCourseDto } from '../dtos/side-bar/side-bar-courses.dto';
import { FindSidebarCoursesByProgramUseCase } from '../../application/use-cases/side-bar/find-progress-by-acronym.use-case';

@Controller('progress')
export class ProgressController {
	constructor(
		private readonly enrollUseCase: EnrollStudentUseCase,
		private readonly completeSubtopicUseCase: CompleteSubtopicUseCase,
		private readonly getProgressByUserAndCourseUseCase: GetProgressByUserAndCourseUseCase,
		private readonly getAllProgressesByUserUseCase: GetAllProgressesByUserUseCase,
		private readonly findSidebarCoursesByProgramUseCase: FindSidebarCoursesByProgramUseCase,
	) {}

	@UseGuards(JwtGuard)
	@Get()
	@ApiOperation({ summary: 'Obtener todos los progresos del estudiante' })
	async getAllProgresses(@Req() req: RequestWithUser): Promise<ApiResponse<ProgressResponseDto[]>> {
		const progresses = await this.getAllProgressesByUserUseCase.execute(req.user.sub);
		return new ApiResponse(progresses.map(mapToProgressResponseDto), 'Progresos obtenidos correctamente');
	}

	@ApiOperation({ summary: 'Inscribirse en un curso con código de matrícula' })
	@SwaggerApiResponse({ status: 201, description: 'Estudiante inscrito correctamente' })
	@SwaggerApiResponse({ status: 400, description: 'Código inválido o curso no disponible' })
	@ApiBody({
		schema: {
			type: 'object',
			properties: {
				code: {
					type: 'string',
					example: 'ABC123',
					description: 'Código único de matrícula del curso',
				},
			},
		},
	})
	@UseGuards(JwtGuard)
	@Post('enroll')
	async enroll(@Body() dto: EnrollInCourseDto, @Req() req: RequestWithUser): Promise<ApiResponse<ProgressResponseDto>> {
		const userId = req.user.sub;
		const progress = await this.enrollUseCase.execute(userId, dto.code);

		return new ApiResponse(mapToDto(progress, ProgressResponseDto), 'Estudiante inscrito correctamente');
	}

	@UseGuards(JwtGuard)
	@ApiOperation({ summary: 'Completa un subtópico y propaga el progreso' })
	@ApiParam({ name: 'programAcronym', example: 'ind' })
	@ApiParam({ name: 'courseSlug', example: 'calculo-i' })
	@ApiParam({ name: 'unitSlug', example: 'unidad-1' })
	@ApiParam({ name: 'topicSlug', example: 'topic-1' })
	@ApiParam({ name: 'subtopicSlug', example: 'video-introductorio' })
	@ApiBody({
		schema: {
			oneOf: [
				{ $ref: getSchemaPath(AutomaticCompletionPayloadDto) },
				{ $ref: getSchemaPath(DownloadCompletionPayloadDto) },
				{ $ref: getSchemaPath(QuizCompletionPayloadDto) },
			],
		},
		examples: {
			download: {
				summary: 'Subtópico tipo descarga',
				value: {
					payload: {
						downloadUrl: 'https://servidor.com/material.pdf',
					},
				},
			},
			quiz: {
				summary: 'Subtópico tipo quiz',
				value: {
					payload: {
						score: 90,
					},
				},
			},
			automatic: {
				summary: 'Subtópico tipo automático',
				value: {},
			},
		},
	})
	@Post(
		'/program/:programAcronym/courses/:courseSlug/units/:unitSlug/topics/:topicSlug/subtopics/:subtopicSlug/complete',
	)
	async completeSubtopic(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Param('unitSlug') unitSlug: string,
		@Param('topicSlug') topicSlug: string,
		@Param('subtopicSlug') subtopicSlug: string,
		@Req() req: RequestWithUser,
		@Body('payload') payload?: any,
	): Promise<ApiResponse<ProgressResponseDto>> {
		const progress = await this.completeSubtopicUseCase.execute({
			userId: req.user.sub,
			programAcronym,
			courseSlug,
			unitSlug,
			topicSlug,
			subtopicSlug,
			payload,
		});

		return new ApiResponse(mapToProgressResponseDto(progress), 'Subtópico completado correctamente');
	}

	@Get('programs/:programAcronym/assigned-courses/sidebar')
	@UseGuards(JwtGuard)
	@ApiOperation({ summary: 'Obtener cursos inscritos con jerarquía y progreso para sidebar' })
	@ApiParam({ name: 'programAcronym', type: String })
	@SwaggerApiResponse({ status: 200, description: 'Cursos del estudiante obtenidos correctamente' })
	async getSidebarCourses(
		@Param('programAcronym') programAcronym: string,
		@Req() req: RequestWithUser,
	): Promise<ApiResponse<SidebarCourseDto[]>> {
		const courses = await this.findSidebarCoursesByProgramUseCase.execute(req.user.sub, programAcronym);
		return new ApiResponse(courses, 'Cursos del estudiante obtenidos correctamente');
	}

	@UseGuards(JwtGuard)
	@Get('program/:programAcronym/courses/:courseSlug')
	@ApiOperation({
		summary:
			'Obtener progreso del estudiante en un curso específico (también sincroniza con nuevo contenido añadido al curso)',
	})
	async getProgressByCourse(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Req() req: RequestWithUser,
	): Promise<ApiResponse<ProgressResponseDto>> {
		const progress = await this.getProgressByUserAndCourseUseCase.execute(req.user.sub, programAcronym, courseSlug);

		return new ApiResponse(mapToProgressResponseDto(progress), 'Progreso del curso obtenido correctamente');
	}
}
