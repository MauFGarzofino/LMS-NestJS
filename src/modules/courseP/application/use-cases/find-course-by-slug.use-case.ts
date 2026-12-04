import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courseP/domain/course.entity';
import { COURSE_REPOSITORY, CourseRepository } from 'src/modules/courseP/domain/course.repository';
import { PROGRAMS_REPOSITORY, IProgramsRepository } from 'src/modules/program/domain/program-repository';

@Injectable()
export class FindCourseBySlugUseCase {
  constructor(
    @Inject(COURSE_REPOSITORY)
    private readonly courseRepo: CourseRepository,

    @Inject(PROGRAMS_REPOSITORY)
    private readonly programRepo: IProgramsRepository,
  ) {}

  async execute(params: { slug: string; programAcronym: string }): Promise<Course> {
    const { slug, programAcronym } = params;

    const program = await this.programRepo.findByAcronym(programAcronym.trim().toLowerCase());
    if (!program) {
      throw new NotFoundException(`Programa '${programAcronym}' no encontrado`);
    }
    // Aquí se busca el curso por slug y programId
    // Si el programId es necesario, se puede pasar como segundo parámetro

    const course = await this.courseRepo.findBySlugAndProgramId(slug, program.id);
    if (!course) {
      throw new NotFoundException('Curso no encontrado con el slug y acrónimo proporcionados');
    }

    return course;
  }
}
