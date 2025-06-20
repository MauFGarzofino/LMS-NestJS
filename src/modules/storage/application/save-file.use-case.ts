import { ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FILE_STORAGE_REPOSITORY, FileStorageRepositoryInterface } from '../domain/file-storage-repository.interface';
import { FileResource } from '../domain/file-resource.entity';
import { CourseRepositoryInterface } from 'src/modules/courses/domain/interfaces/course-repository';
import { COURSES_REPOSITORY } from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { CreateFileResourceDto } from '../presentation/dtos/create-files.dto';

@Injectable()
export class SaveFileUseCase {
	constructor(
		@Inject(FILE_STORAGE_REPOSITORY)
		private readonly repo: FileStorageRepositoryInterface,

		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: ProgramRepositoryInterface,

		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseRepositoryInterface,
	) {}

	async execute(params: {
		file: Express.Multer.File;
		dto: CreateFileResourceDto;
		programAcronym: string;
		courseSlug: string;
		index: number;
		uploaderId: string;
	}): Promise<FileResource> {
		const { file, dto, programAcronym, courseSlug, uploaderId, index } = params;

		const program = await this.programRepo.findByAcronym(programAcronym.toLowerCase().trim());
		if (!program) throw new NotFoundException('Programa no encontrado');

		const course = await this.courseRepo.findBySlugAndProgramId(courseSlug, program.id);
		if (!course) throw new NotFoundException('Curso no encontrado');

		if (course.teacherId?.toString() !== uploaderId) {
			throw new ForbiddenException('Solo el docente asignado puede subir recursos a este curso.');
		}

		const sizeInMB = +(file.size / (1024 * 1024)).toFixed(2);

		const fileEntity = new FileResource({
			title: dto.title?.[index],
			filename: file.filename,
			originalName: file.originalname,
			mimeType: file.mimetype,
			sizeInBytes: file.size,
			sizeInMb: sizeInMB,
			context: 'resource',
			uploaderId,
			courseId: course.id,
			description: dto.description?.[index],
		});

		return this.repo.saveFile(fileEntity);
	}
}
