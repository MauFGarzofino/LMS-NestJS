import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courseP/domain/course.entity';
import { CourseRepository } from 'src/modules/courseP/domain/course.repository';

import { COURSE_REPOSITORY } from 'src/modules/courseP/domain/course.repository';
//Maurcio adaptar
//import { ProgramRepository } from 'src/modules/program/domain/program.repository';
//import { PROGRAMS_REPOSITORY } from 'src/modules/program/domain/program-service.interface';

import { UserRepository } from 'src/modules/users/domain/user-repository';
import { USERS_REPOSITORY } from 'src/modules/users/domain/user-repository';

@Injectable()
export class AssignTeacherToCourseUseCase {
  constructor(
    @Inject(COURSE_REPOSITORY)
    private readonly courseRepo: CourseRepository,

    // @Inject(PROGRAMS_REPOSITORY)
    // private readonly programRepo: ProgramRepository,

    @Inject(USERS_REPOSITORY)
    private readonly userRepo: UserRepository,
  ) {}

  async execute(params: { slug: string; programAcronym: string; teacherId: string }): Promise<Course> {
    const { slug, programAcronym, teacherId } = params;

    // const program = await this.programRepo.findByAcronym(programAcronym.toLowerCase());
    // if (!program) throw new NotFoundException(`Programa '${programAcronym}' no encontrado`);

    // const course = await this.courseRepo.findBySlugAndProgramId(slug, program.id);
    // if (!course) throw new NotFoundException('Curso no encontrado');

    const teacher = await this.userRepo.findOne(teacherId);
    if (!teacher) throw new NotFoundException('Profesor no encontrado');

    if (!teacher.roles.includes('teacher')) {
      throw new BadRequestException('El usuario no tiene rol de docente');
    }

    //Maurico corregir
    return this.courseRepo.assignTeacher(course.id, teacherId);
  }
}
