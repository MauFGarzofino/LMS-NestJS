import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import { CourseRepositoryInterface } from 'src/modules/courses/domain/interfaces/course-repository';
import { COURSES_REPOSITORY } from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	ProgramRepositoryInterface,
	PROGRAMS_REPOSITORY,
} from 'src/modules/courses/domain/interfaces/program-repository';

@Injectable()
export class UnassignTeacherFromCourseUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseRepositoryInterface,

		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: ProgramRepositoryInterface,
	) {}

	async execute(params: { slug: string; programAcronym: string }): Promise<Course> {
		const { slug, programAcronym } = params;

		const program = await this.programRepo.findByAcronym(programAcronym.toLowerCase());
		if (!program) throw new NotFoundException(`Programa '${programAcronym}' no encontrado`);

		const course = await this.repo.findBySlugAndProgramId(slug, program.id);
		if (!course) throw new NotFoundException('Curso no encontrado');

		return this.repo.unassignTeacher(course.id);
	}
}
