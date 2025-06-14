import { Inject, Injectable, NotFoundException } from '@nestjs/common';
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
export class FindCourseBySlugUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: ProgramRepositoryInterface,
	) {}

	async execute(params: { slug: string; programAcronym: string }): Promise<Course> {
		const { slug, programAcronym } = params;

		const program = await this.programRepo.findByAcronym(programAcronym);
		if (!program) {
			throw new NotFoundException(`Programa '${programAcronym}' no encontrado`);
		}

		const course = await this.repo.findBySlugAndProgramId(slug, program.id);
		if (!course) {
			throw new NotFoundException('Curso no encontrado con el slug y acrónimo proporcionados');
		}

		console.log(course);

		return course;
	}
}
