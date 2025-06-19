import {
	Controller,
	Post,
	UseGuards,
	Param,
	Body,
	Req,
	UploadedFile,
	UseInterceptors,
	UploadedFiles,
} from '@nestjs/common';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { CreateTaskUseCase } from '../../application/use-cases/tasks/create-task.use-case';
import { Task } from '../../domain/entities/task.entity';
import { CreateTaskDto } from '../dtos/task/create-task.dto';
import { JwtGuard } from 'src/modules/auth/infrastructure/guards/jwt.guard';
import { RequestWithUser } from 'src/utils/types/request-with-user';
import { ApiOperation, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { UploadMultipleInterceptor } from 'src/modules/storage/presentation/interceptors/upload-multiple.interceptor';

@Controller('')
export class TaskController {
	constructor(private readonly createTaskUseCase: CreateTaskUseCase) {}

	@UseGuards(JwtGuard)
	@UseInterceptors(UploadMultipleInterceptor('task'))
	@Post('programs/:programAcronym/courses/:courseSlug/tasks')
	@ApiOperation({ summary: 'Crear tarea con archivo adjunto (PDF, PPT, etc.)' })
	@ApiConsumes('multipart/form-data')
	@ApiBody({
		schema: {
			type: 'object',
			properties: {
				title: { type: 'string', example: 'Tarea de lectura' },
				description: { type: 'string', example: 'Entregar resumen' },
				dueDate: { type: 'string', format: 'date-time', example: '2025-07-01T23:59:59Z' },
				maxScore: { example: 100 },
				unitSlug: { type: 'string', example: 'unidad-1' },
				files: {
					type: 'array',
					items: {
						type: 'string',
						format: 'binary',
					},
				},
			},
			required: ['title', 'description', 'dueDate', 'maxScore'],
		},
	})
	async createTask(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@UploadedFiles() files: Express.Multer.File[],
		@Body() dto: CreateTaskDto,
		@Req() req: RequestWithUser,
	): Promise<ApiResponse<Task>> {
		const task = await this.createTaskUseCase.execute({
			...dto,
			programAcronym,
			courseSlug,
			teacherId: req.user.sub,
			files,
		});

		return new ApiResponse(task, 'Tarea creada correctamente');
	}
}
