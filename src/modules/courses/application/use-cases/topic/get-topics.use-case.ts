import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { Topic } from 'src/modules/courses/domain/entities/topic.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import { PROGRAMS_REPOSITORY, IProgramsRepository } from 'src/modules/program/domain/program-repository';

@Injectable()
export class GetTopicsUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: IProgramsRepository,

		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseServiceInterface,
	) {}

	async execute(params: { programAcronym: string; courseSlug: string; unitSlug: string }): Promise<Topic[]> {
		const { programAcronym, courseSlug, unitSlug } = params;

		const program = await this.programRepo.findByAcronym(programAcronym);
		if (!program) throw new NotFoundException('Programa académico no encontrado');

		const course = await this.courseRepo.findBySlugAndProgramId(courseSlug, program.id);
		if (!course) throw new NotFoundException('Curso no encontrado');

		const unit = course.units?.find((u) => u.slug === unitSlug);
		if (!unit) throw new NotFoundException('Unidad no encontrada');
		
		return this.courseRepo.getTopics(course.id, unit.id!.toString());
	}
}
