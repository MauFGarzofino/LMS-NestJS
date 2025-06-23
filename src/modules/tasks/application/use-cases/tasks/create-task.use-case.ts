import { Injectable, Inject, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { CourseRepositoryInterface } from 'src/modules/courses/domain/interfaces/course-repository';
import { COURSES_REPOSITORY } from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	ProgramRepositoryInterface,
	PROGRAMS_REPOSITORY,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { FileResource } from 'src/modules/storage/domain/file-resource.entity';
import {
	FILE_STORAGE_REPOSITORY,
	FileStorageRepositoryInterface,
} from 'src/modules/storage/domain/file-storage-repository.interface';
import { Task } from 'src/modules/tasks/domain/entities/task.entity';
import {
	TASK_REPOSITORY,
	TaskRepositoryInterface,
} from 'src/modules/tasks/domain/interfaces/task-repository.interface';
import { CreateTaskDto } from 'src/modules/tasks/presentation/dtos/task/create-task.dto';
import { generateSlug } from 'src/utils/middleware/generate-slug.middleware';

export interface CreateTaskInput extends CreateTaskDto {
	programAcronym: string;
	courseSlug: string;
	teacherId: string;
	files?: Express.Multer.File[];
}

@Injectable()
export class CreateTaskUseCase {
	constructor(
		@Inject(TASK_REPOSITORY)
		private readonly taskRepo: TaskRepositoryInterface,

		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseRepositoryInterface,

		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: ProgramRepositoryInterface,

		@Inject(FILE_STORAGE_REPOSITORY)
		private readonly fileRepo: FileStorageRepositoryInterface,
	) {}

	async execute(input: CreateTaskInput): Promise<Task> {
		const { programAcronym, courseSlug, teacherId, files, ...dto } = input;

		const program = await this.programRepo.findByAcronym(programAcronym.toLowerCase());
		if (!program) throw new NotFoundException('Programa académico no encontrado');

		const course = await this.courseRepo.findBySlugAndProgramId(courseSlug, program.id);
		if (!course) throw new NotFoundException('Curso no encontrado');

		if (course.teacherId !== teacherId) {
			throw new ForbiddenException('No tienes permiso para gestionar tareas en este curso');
		}

		const slug = generateSlug(dto.title);
		const slugExists = await this.taskRepo.existsSlugInCourse(slug, course.id);
		if (slugExists) {
			throw new BadRequestException('Ya existe una tarea con ese título en este curso');
		}
		
		// Guardar archivos subidos
		let resourceFilenames: string[] = [];

		if (files && files.length > 0) {
			for (const file of files) {
				const sizeInMB = +(file.size / (1024 * 1024)).toFixed(2);
				await this.fileRepo.saveFile(
					new FileResource({
						filename: file.filename,
						originalName: file.originalname,
						mimeType: file.mimetype,
						sizeInBytes: file.size,
						sizeInMb: sizeInMB,
						context: 'task',
						uploaderId: teacherId,
						courseId: course.id,
						description: `Archivo adjunto de tarea: ${dto.title}`,
					}),
				);
				resourceFilenames.push(file.filename);
			}
		}

		if (dto.resources && dto.resources.length > 0) {
			resourceFilenames = [...resourceFilenames, ...dto.resources];
		}

		const task = new Task({
			title: dto.title,
			slug,
			description: dto.description,
			dueDate: new Date(dto.dueDate),
			maxScore: dto.maxScore,
			courseId: course.id,
			courseSlug: course.slug,
			unitSlug: dto.unitSlug,
			unitId: dto.unitSlug,
			resources: resourceFilenames,
			createdBy: teacherId,
		});

		return this.taskRepo.create(task);
	}
}
