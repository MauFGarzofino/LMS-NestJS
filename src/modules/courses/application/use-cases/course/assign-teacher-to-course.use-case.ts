import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import { CourseRepositoryInterface } from 'src/modules/courses/domain/interfaces/course-repository';
import { COURSES_REPOSITORY } from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	ProgramRepositoryInterface,
	PROGRAMS_REPOSITORY,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { UserRepository, USERS_REPOSITORY } from 'src/modules/users/domain/user-repository';

@Injectable()
export class AssignTeacherToCourseUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseRepositoryInterface,

		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: ProgramRepositoryInterface,

		@Inject(USERS_REPOSITORY)
		private readonly userRepo: UserRepository,
	) {}

	async execute(params: { slug: string; programAcronym: string; teacherId: string }): Promise<Course> {
		const { slug, programAcronym, teacherId } = params;

		const program = await this.programRepo.findByAcronym(programAcronym.toLocaleLowerCase());
		if (!program) throw new NotFoundException(`Programa '${programAcronym}' no encontrado`);

		const course = await this.repo.findBySlugAndProgramId(slug, program.id);
		if (!course) throw new NotFoundException('Curso no encontrado');

		const teacher = await this.userRepo.findOne(teacherId);
		if (!teacher) throw new NotFoundException('Profesor no encontrado');

		if (!teacher.roles.includes('teacher')) {
			throw new BadRequestException('El usuario no tiene rol de docente');
		}

		return this.repo.assignTeacher(course.id, teacherId);
	}
}
