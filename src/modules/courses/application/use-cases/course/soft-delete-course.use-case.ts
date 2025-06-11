import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';

@Injectable()
export class SoftDeleteCourseUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,

		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepository: ProgramRepositoryInterface,
	) {}

	async execute(params: { slug: string; programAcronym: string }): Promise<Course> {
		const { slug, programAcronym } = params;

		const program = await this.programRepository.findByAcronym(programAcronym);
		if (!program) {
			throw new NotFoundException(`Programa '${programAcronym}' no encontrado`);
		}

		const course = await this.repo.findBySlugAndProgramId(slug, program.id);
		if (!course) {
			throw new NotFoundException('Curso no encontrado con el slug y acrónimo proporcionados');
		}

		const timestamp = Date.now();
		const deletedSlug = `${course.slug}__deleted__${timestamp}`;
		const deletedName = `${course.name} (desactivado ${new Date(timestamp).toLocaleDateString()})`;

		return this.repo.update(course.id, {
			isActive: false,
			slug: deletedSlug,
			name: deletedName,
		});
	}
}
