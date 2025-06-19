import { Inject, Injectable, NotFoundException } from '@nestjs/common';

import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { FileResource } from 'src/modules/storage/domain/file-resource.entity';
import {
	FILE_STORAGE_REPOSITORY,
	FileStorageRepositoryInterface,
} from 'src/modules/storage/domain/file-storage-repository.interface';

@Injectable()
export class GetResourcesByCourseUseCase {
	constructor(
		@Inject(FILE_STORAGE_REPOSITORY)
		private readonly repo: FileStorageRepositoryInterface,

		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseServiceInterface,

		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: ProgramRepositoryInterface,
	) {}

	async execute(params: { slug: string; programAcronym: string }): Promise<FileResource[]> {
		const { slug, programAcronym } = params;

		const program = await this.programRepo.findByAcronym(programAcronym);
		if (!program) {
			throw new NotFoundException(`Programa '${programAcronym}' no encontrado`);
		}

		const course = await this.courseRepo.findBySlugAndProgramId(slug, program.id);
		if (!course) {
			throw new NotFoundException(`Curso con slug '${slug}' no encontrado en el programa '${programAcronym}'`);
		}

		const resources = await this.repo.findResourcesByCourse(course.id);

		if (!resources.length) {
			throw new NotFoundException(`El curso '${course.name}' no tiene recursos subidos`);
		}

		return resources;
	}
}
