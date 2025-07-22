import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse as SwaggerResponse,
  getSchemaPath,
  ApiTags,
} from '@nestjs/swagger';

import { JwtGuard } from 'src/modules/auth/infrastructure/guards/jwt.guard';
import { RequestWithUser } from 'src/utils/types/request-with-user';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';

import { EnrollStudentUseCase } from '../../application/use-cases/progress/enrollment-student.use-case';
import { GetAllProgressesByUserUseCase } from '../../application/use-cases/progress/get-all-progresses-by-user.use-case';
import { GetProgressByUserAndCourseUseCase } from '../../application/use-cases/progress/get-progress-by-user-and-course.use-case';
import { CompleteSubtopicUseCase } from '../../application/use-cases/subtopic/complete-subtopic.use-case';
import { FindSidebarCoursesByProgramUseCase } from '../../application/use-cases/side-bar/find-progress-by-acronym.use-case';

import { EnrollInCourseDto } from '../dtos/enroll-in-course.dto';
import { ProgressResponseDto } from '../dtos/progress-response.dto';
import { SidebarCourseDto } from '../dtos/side-bar-courses.dto';

import { AutomaticCompletionPayloadDto } from 'src/modules/subtopicprogress/presentation/dtos/subtopic/automatic-completion.dto.';
import { DownloadCompletionPayloadDto } from 'src/modules/subtopicprogress/presentation/dtos/subtopic/download-completion.dto';
import { QuizCompletionPayloadDto } from 'src/modules/subtopicprogress/presentation/dtos/subtopic/quiz-completion.dto';

import { mapToProgressResponseDto } from '../mappers/progress.mapper';

@ApiTags('progress')
@Controller('progress')
export class ProgressController {
  constructor(
    private readonly enrollUseCase: EnrollStudentUseCase,
    private readonly getAllProgressesUseCase: GetAllProgressesByUserUseCase,
    private readonly getProgressByCourseUseCase: GetProgressByUserAndCourseUseCase,
    private readonly completeSubtopicUseCase: CompleteSubtopicUseCase,
    private readonly sidebarCoursesUseCase: FindSidebarCoursesByProgramUseCase,
  ) {}

  /* ------------------------------------------------------------------ */
  /* LISTAR TODOS LOS PROGRESOS DEL USUARIO                              */
  /* ------------------------------------------------------------------ */
  @UseGuards(JwtGuard)
  @Get()
  @ApiOperation({ summary: 'Obtener todos los progresos del estudiante' })
  async getAllProgresses(
    @Req() req: RequestWithUser,
  ): Promise<ApiResponse<ProgressResponseDto[]>> {
    const progresses = await this.getAllProgressesUseCase.execute(req.user.sub);
    return new ApiResponse(
      progresses.map(mapToProgressResponseDto),
      'Progresos obtenidos correctamente',
    );
  }

  /* ------------------------------------------------------------------ */
  /* INSCRIPCIÓN AL CURSO                                                */
  /* ------------------------------------------------------------------ */
  @UseGuards(JwtGuard)
  @Post('enroll')
  @ApiOperation({ summary: 'Inscribirse en un curso con código de matrícula' })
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
  @SwaggerResponse({ status: 201, description: 'Estudiante inscrito correctamente' })
  async enroll(
    @Body() dto: EnrollInCourseDto,
    @Req() req: RequestWithUser,
  ): Promise<ApiResponse<ProgressResponseDto>> {
    const progress = await this.enrollUseCase.execute(req.user.sub, dto.code);
    return new ApiResponse(
      mapToProgressResponseDto(progress),
      'Estudiante inscrito correctamente',
    );
  }

  /* ------------------------------------------------------------------ */
  /* COMPLETAR SUBTÓPICO                                                 */
  /* ------------------------------------------------------------------ */
  @UseGuards(JwtGuard)
  @Post(
    'program/:programAcronym/courses/:courseSlug/units/:unitSlug/topics/:topicSlug/subtopics/:subtopicSlug/complete',
  )
  @ApiOperation({ summary: 'Completa un subtópico y actualiza el progreso' })
  @ApiParam({ name: 'programAcronym', example: 'ind' })
  @ApiParam({ name: 'courseSlug', example: 'calculo-i' })
  @ApiParam({ name: 'unitSlug', example: 'unidad-1' })
  @ApiParam({ name: 'topicSlug', example: 'tema-1' })
  @ApiParam({ name: 'subtopicSlug', example: 'introduccion-video' })
  @ApiBody({
    schema: {
      oneOf: [
        { $ref: getSchemaPath(AutomaticCompletionPayloadDto) },
        { $ref: getSchemaPath(DownloadCompletionPayloadDto) },
        { $ref: getSchemaPath(QuizCompletionPayloadDto) },
      ],
    },
  })
  async completeSubtopic(
    @Param('programAcronym') programAcronym: string,
    @Param('courseSlug') courseSlug: string,
    @Param('unitSlug') unitSlug: string,
    @Param('topicSlug') topicSlug: string,
    @Param('subtopicSlug') subtopicSlug: string,
    @Body('payload') payload: any,
    @Req() req: RequestWithUser,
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
    return new ApiResponse(
      mapToProgressResponseDto(progress),
      'Subtópico completado correctamente',
    );
  }

  /* ------------------------------------------------------------------ */
  /* CURSOS PARA SIDEBAR                                                 */
  /* ------------------------------------------------------------------ */
  @UseGuards(JwtGuard)
  @Get('programs/:programAcronym/assigned-courses/sidebar')
  @ApiOperation({ summary: 'Obtener cursos inscritos y progreso para sidebar' })
  @ApiParam({ name: 'programAcronym', type: String })
  async getSidebarCourses(
    @Param('programAcronym') programAcronym: string,
    @Req() req: RequestWithUser,
  ): Promise<ApiResponse<SidebarCourseDto[]>> {
    const sidebar = await this.sidebarCoursesUseCase.execute(
      req.user.sub,
      programAcronym,
    );
    return new ApiResponse(sidebar, 'Cursos obtenidos correctamente');
  }

  /* ------------------------------------------------------------------ */
  /* PROGRESO DETALLADO DE UN CURSO                                      */
  /* ------------------------------------------------------------------ */
  @UseGuards(JwtGuard)
  @Get('program/:programAcronym/courses/:courseSlug')
  @ApiOperation({ summary: 'Obtener progreso detallado de un curso' })
  async getProgressByCourse(
    @Param('programAcronym') programAcronym: string,
    @Param('courseSlug') courseSlug: string,
    @Req() req: RequestWithUser,
  ): Promise<ApiResponse<ProgressResponseDto>> {
    const progress = await this.getProgressByCourseUseCase.execute(
      req.user.sub,
      programAcronym,
      courseSlug,
    );
    return new ApiResponse(
      mapToProgressResponseDto(progress),
      'Progreso del curso obtenido correctamente',
    );
  }
}
