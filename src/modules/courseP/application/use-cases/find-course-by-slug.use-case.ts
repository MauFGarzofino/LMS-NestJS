import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courseP/domain/course.entity';
import { COURSE_REPOSITORY, CourseRepository } from 'src/modules/courseP/domain/course.repository';
//Maurcio
//import { PROGRAMS_REPOSITORY, ProgramRepository } from 'src/modules/program/domain/program-service.interface';

@Injectable()
export class FindCourseBySlugUseCase {
  constructor(
    @Inject(COURSE_REPOSITORY)
    private readonly courseRepo: CourseRepository,

    // @Inject(PROGRAMS_REPOSITORY)
    // private readonly programRepo: ProgramRepository,
  ) {}

  async execute(params: { slug: string; programAcronym: string }): Promise<Course> {
    const { slug, programAcronym } = params;

    // const program = await this.programRepo.findByAcronym(programAcronym.trim().toLowerCase());
    // if (!program) {
    //   throw new NotFoundException(`Programa '${programAcronym}' no encontrado`);
    // }


    //error normal falta programId y quitar el comentado despues da normal
    const course = await this.courseRepo.findBySlugAndProgramId(slug, /*program.id*/);
    if (!course) {
      throw new NotFoundException('Curso no encontrado con el slug y acrónimo proporcionados');
    }

    return course;
  }
}
