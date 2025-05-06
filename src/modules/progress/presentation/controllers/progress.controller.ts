import {
	Body,
	Controller,
	Get,
	Param,
	Post,
	Query,
	Req,
	UseGuards,
} from '@nestjs/common';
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

@Controller('progress')
export class ProgressController {
	constructor(
		private readonly enrollUseCase: EnrollStudentUseCase,
		private readonly getStudentProgressUseCase: GetStudentProgressInCourseUseCase,
		private readonly getAllStudentsProgressUseCase: GetAllStudentsInCourseProgressUseCase,
		private readonly markTopicAsCompletedUseCase: CompleteTopicUseCase,
		private readonly getStudentEnrolledCoursesUseCase: GetStudentEnrolledCoursesUseCase,
	) {}

	// Estudiante: inscribirse en un curso
	@UseGuards(JwtGuard)
	@Post('enroll')
	async enroll(
		@Body() dto: EnrollInCourseDto,
		@Req() req: RequestWithUser,
	): Promise<ApiResponse<ProgressResponseDto>> {
		const userId = req.user.sub;
		const progress = await this.enrollUseCase.execute(userId, dto.code);

		return new ApiResponse(
			mapToDto(progress, ProgressResponseDto),
			'Estudiante inscrito correctamente',
		);
	}

	// Estudiante: ver su progreso en un curso
	@UseGuards(JwtGuard)
	@Get('me/:courseId')
	async getStudentProgress(
		@Param('courseId') courseId: string,
		@Req() req: RequestWithUser,
	): Promise<ApiResponse<ProgressResponseDto>> {
		const progress = await this.getStudentProgressUseCase.execute(
			req.user.sub,
			courseId,
		);

		return new ApiResponse(
			mapToDto(progress, ProgressResponseDto),
			'Progreso del curso recuperado correctamente',
		);
	}

	// Docente/admin: ver progreso de todos los estudiantes en un curso
	@UseGuards(JwtGuard)
	@Get('course/:courseId')
	async getAllProgressForCourse(
		@Param('courseId') courseId: string,
	): Promise<ApiResponse<ProgressResponseDto[]>> {
		const progresses =
			await this.getAllStudentsProgressUseCase.execute(courseId);

		return new ApiResponse(
			progresses.map((progress) => mapToDto(progress, ProgressResponseDto)),
			'Progresos del curso cargados correctamente',
		);
	}

	// Estudiante: marcar unidad como completada
	@UseGuards(JwtGuard)
	@Post('course/:courseId/unit/:unitId/topic/:topicId/complete')
	async completeTopic(
		@Param('courseId') courseId: string,
		@Param('unitId') unitId: string,
		@Param('topicId') topicId: string,
		@Req() req: RequestWithUser,
	): Promise<ApiResponse<TopicProgressResponseDto>> {
		const topic = await this.markTopicAsCompletedUseCase.execute(
			req.user.sub,
			courseId,
			unitId,
			topicId,
		);

		return new ApiResponse(
			mapToDto(topic, TopicProgressResponseDto),
			'Tópico marcado como completado',
		);
	}

	// Estudiante: ver cursos en los que está inscrito
	@UseGuards(JwtGuard)
	@Get('student/courses')
	async getEnrolledCourses(
		@Req() req: RequestWithUser,
		@Query('majorId') majorId?: string,
	): Promise<ApiResponse<EnrolledCourseProgressDto[]>> {
		const result = await this.getStudentEnrolledCoursesUseCase.execute(
			req.user.sub,
			majorId,
		);

		return new ApiResponse(
			result.map((course) => mapToDto(course, EnrolledCourseProgressDto)),
			'Cursos inscritos cargados correctamente',
		);
	}
}
