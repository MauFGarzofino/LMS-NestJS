import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CourseRepositoryInterface } from 'src/modules/courses/domain/interfaces/course-repository';
import { COURSES_REPOSITORY } from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { LiteCourseInfo } from 'src/modules/courses/domain/value-objects/lite-course-info';

@Injectable()
export class GetCoursesGroupedByAcademicLevelUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseRepositoryInterface,
		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: ProgramRepositoryInterface,
	) {}

	async execute(programAcronym: string): Promise<{
		groupBy: string;
		data: {
			academicLevel: number;
			courses: LiteCourseInfo[];
		}[];
	}> {
		const program = await this.programRepo.findByAcronym(programAcronym.trim().toLowerCase());
		if (!program || !program.isActive) {
			throw new NotFoundException('Programa académico no encontrado o inactivo.');
		}

		return this.courseRepo.findGroupedByAcademicLevel(program.id);
	}
}
