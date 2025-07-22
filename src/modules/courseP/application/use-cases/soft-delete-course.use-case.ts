import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courseP/domain/course.entity';
import { COURSE_REPOSITORY, CourseRepository } from 'src/modules/courseP/domain/course.repository';
//import { PROGRAMS_REPOSITORY, ProgramRepositoryInterface } from 'src/modules/program/domain/program.repository';

@Injectable()
export class SoftDeleteCourseUseCase {
  constructor(
    @Inject(COURSE_REPOSITORY)
    private readonly repo: CourseRepository,

    // @Inject(PROGRAMS_REPOSITORY)
    // private readonly programRepo: ProgramRepositoryInterface,
  ) {}

  async execute(params: { slug: string; programAcronym: string }): Promise<Course> {
    const { slug, programAcronym } = params;
    // const program = await this.programRepo.findByAcronym(programAcronym);
    // if (!program) throw new NotFoundException(`Programa '${programAcronym}' no encontrado`);

    const course = await this.repo.findBySlugAndProgramId(slug, /*program.id*/);
    if (!course) throw new NotFoundException('Curso no encontrado');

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