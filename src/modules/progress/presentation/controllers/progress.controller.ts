import { Body, Controller, Get, Param, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { EnrollStudentUseCase } from '../../application/use-cases/progress/enrollment-student.use-case';
import { EnrollInCourseDto } from '../dtos/enroll-in-course.dto';
import { ProgressResponseDto } from '../dtos/progress-response.dto';
import { JwtGuard } from 'src/modules/auth/infrastructure/guards/jwt.guard';
import { RequestWithUser } from 'src/utils/types/request-with-user';
import { GetAllStudentsInCourseProgressUseCase } from '../../application/use-cases/progress/get-course-progress-list.use-case';
import { GetStudentProgressInCourseUseCase } from '../../application/use-cases/progress/get-student-progress.use-case';
import { CompleteTopicUseCase } from '../../application/use-cases/topic/mark-topic-as-completed.use-case';
import { TopicProgressResponseDto } from '../dtos/topic-progress-response.dto';
import { mapToDto } from 'src/utils/map-to-dto';
import { EnrolledCourseProgressDto } from '../dtos/enrolled-course.dto';
import { GetStudentEnrolledCoursesUseCase } from '../../application/use-cases/progress/get-enrolled-course.use-case';
import { ApiOperation, ApiParam, ApiBody, ApiQuery } from '@nestjs/swagger';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';
import { SubmitQuizDto } from '../dtos/submit-quiz.dto';
import { GetEnrolledCoursesQueryDto } from '../dtos/get-enrolled-courses-query.dto';
import { unlockTopicDto } from '../dtos/unlock-subtopic.dto';
import { unlockTopicUseCase } from '../../application/use-cases/progress/unlock-subtopic.use-case';
import { plainToInstance } from 'class-transformer';

@Controller('progress')
export class ProgressController {
	constructor(
		private readonly enrollUseCase: EnrollStudentUseCase,
		private readonly getStudentProgressUseCase: GetStudentProgressInCourseUseCase,
		private readonly getAllStudentsProgressUseCase: GetAllStudentsInCourseProgressUseCase,
		private readonly markTopicAsCompletedUseCase: CompleteTopicUseCase,
		private readonly getStudentEnrolledCoursesUseCase: GetStudentEnrolledCoursesUseCase,
		private readonly unlockTopicUseCase: unlockTopicUseCase,
	) {}

	// Estudiante: inscribirse en un curso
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

	// Estudiante: ver su progreso en un curso
	@ApiOperation({ summary: 'Obtener el progreso del estudiante en un curso' })
	@ApiParam({ name: 'courseId', description: 'ID del curso', required: true })
	@SwaggerApiResponse({ status: 200, description: 'Progreso del curso recuperado correctamente' })
	@SwaggerApiResponse({ status: 404, description: 'Progreso no encontrado o no estás inscrito' })
	@UseGuards(JwtGuard)
	@Get('me/:courseId')
	async getStudentProgress(
		@Param('courseId') courseId: string,
		@Req() req: RequestWithUser,
	): Promise<ApiResponse<ProgressResponseDto>> {
		const progress = await this.getStudentProgressUseCase.execute(req.user.sub, courseId);

		return new ApiResponse(mapToDto(progress, ProgressResponseDto), 'Progreso del curso recuperado correctamente');
	}

	// Docente/admin: ver progreso de todos los estudiantes en un curso
	@ApiOperation({ summary: 'Ver progreso de todos los estudiantes en un curso (admin/docente)' })
	@ApiParam({ name: 'courseId', description: 'ID del curso', required: true })
	@SwaggerApiResponse({ status: 200, description: 'Progresos del curso cargados correctamente' })
	@SwaggerApiResponse({ status: 404, description: 'Curso no encontrado o sin estudiantes inscritos' })
	@UseGuards(JwtGuard)
	@Get('course/:courseId')
	async getAllProgressForCourse(@Param('courseId') courseId: string): Promise<ApiResponse<ProgressResponseDto[]>> {
		const progresses = await this.getAllStudentsProgressUseCase.execute(courseId);

		return new ApiResponse(
			progresses.map((progress) => mapToDto(progress, ProgressResponseDto)),
			'Progresos del curso cargados correctamente',
		);
	}

	// Estudiante: marcar tópico como completado
	@UseGuards(JwtGuard)
	@Post('course/:courseId/unit/:unitId/topic/:topicId/complete')
	@ApiOperation({ summary: 'Marcar un tópico como completado' })
	@ApiParam({ name: 'courseId', required: true })
	@ApiParam({ name: 'unitId', required: true })
	@ApiParam({ name: 'topicId', required: true })
	@SwaggerApiResponse({ status: 200, description: 'Tópico marcado como completado correctamente' })
	@SwaggerApiResponse({ status: 404, description: 'Curso o tópico no encontrado' })
	@SwaggerApiResponse({ status: 400, description: 'Condiciones de completado no válidas' })
	@ApiBody({
		schema: {
			type: 'object',
			properties: {
				score: {
					type: 'number',
					description: 'Puntaje obtenido (solo requerido para tópicos de tipo "quiz")',
					example: 80,
				},
			},
		},
		examples: {
			quiz: {
				summary: 'Tópico tipo quiz',
				value: { score: 85 },
			},
			automatic: {
				summary: 'Tópico tipo automático (texto o video)',
				value: {},
			},
			download: {
				summary: 'Tópico tipo descarga',
				value: {},
			},
		},
	})
	async completeTopic(
		@Param('courseId') courseId: string,
		@Param('unitId') unitId: string,
		@Param('topicId') topicId: string,
		@Req() req: RequestWithUser,
		@Body('score') score?: number,
	): Promise<ApiResponse<TopicProgressResponseDto>> {
		const topic = await this.markTopicAsCompletedUseCase.execute(req.user.sub, courseId, unitId, topicId, score);

		return new ApiResponse(mapToDto(topic, TopicProgressResponseDto), 'Tópico marcado como completado');
	}

	// @UseGuards(JwtGuard)
	// @Post('course/:courseId/unit/:unitId/topic/:topicId/quiz/submit')
	// @ApiOperation({ summary: 'Enviar respuestas del quiz y marcar como completado si corresponde' })
	// @ApiParam({ name: 'courseId', type: String })
	// @ApiParam({ name: 'unitId', type: String })
	// @ApiParam({ name: 'topicId', type: String })
	// @ApiBody({ type: SubmitQuizDto })
	// @SwaggerApiResponse({ status: 200, description: 'Respuestas evaluadas y progreso actualizado' })
	// async submitQuiz(
	// 	@Param('courseId') courseId: string,
	// 	@Param('unitId') unitId: string,
	// 	@Param('topicId') topicId: string,
	// 	@Body() dto: SubmitQuizDto,
	// 	@Req() req: RequestWithUser,
	// ): Promise<ApiResponse<TopicProgressResponseDto>> {
	// 	const topic = await this.submitQuizUseCase.execute(req.user.sub, courseId, unitId, topicId, dto.answers);

	// 	return new ApiResponse(mapToDto(topic, TopicProgressResponseDto), 'Quiz evaluado correctamente');
	// }

	// Estudiante: ver cursos en los que está inscrito
	@ApiOperation({ summary: 'Obtener cursos inscritos del estudiante por carrera' })
	@ApiQuery({
		name: 'programId',
		required: true,
		type: String,
		description: 'ID de la carrera (programId)',
	})
	@SwaggerApiResponse({
		status: 200,
		description: 'Cursos inscritos cargados correctamente',
	})
	@SwaggerApiResponse({
		status: 400,
		description: 'Debe proporcionar el ID de la carrera (programId)',
	})
	@SwaggerApiResponse({
		status: 401,
		description: 'No autenticado',
	})
	@UseGuards(JwtGuard)
	@Get('student/courses')
	async getEnrolledCourses(
		@Req() req: RequestWithUser,
		@Query() query: GetEnrolledCoursesQueryDto,
	): Promise<ApiResponse<EnrolledCourseProgressDto[]>> {
		const result = await this.getStudentEnrolledCoursesUseCase.execute(req.user.sub, query.programId);

		return new ApiResponse(
			result.map((course) => mapToDto(course, EnrolledCourseProgressDto)),
			'Cursos inscritos cargados correctamente',
		);
	}

	@Post('unlock-subtopic')
	@UseGuards(JwtGuard)
	@ApiOperation({ summary: 'Desbloquea un subtópico para el estudiante' })
	async unlockTopic(
		@Body() dto: unlockTopicDto,
		@Req() req: RequestWithUser,
	): Promise<ApiResponse<ProgressResponseDto>> {
		const progress = await this.unlockTopicUseCase.execute(req.user.sub, dto);
		const responseDto = plainToInstance(ProgressResponseDto, progress, {
			excludeExtraneousValues: true,
		});
		return new ApiResponse(responseDto, 'Subtópico desbloqueado');
	}
}
