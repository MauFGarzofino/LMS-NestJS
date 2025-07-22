import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import {
  COURSE_REPOSITORY,
  CourseRepository,
} from 'src/modules/courseP/domain/course.repository';
// import {
//   PROGRAMS_REPOSITORY,
//   ProgramRepositoryInterface,
// } from 'src/modules/courses/domain/interfaces/program-repository';

@Injectable()
export class FindCoursesByProgramUseCase {
  constructor(
    @Inject(COURSE_REPOSITORY)
    private readonly repo: CourseRepository,

    // @Inject(PROGRAMS_REPOSITORY)
    // private readonly programRepo: ProgramRepositoryInterface,
  ) {}

  async execute(programAcronym: string): Promise<Course[]> {
    const normalizedAcronym = programAcronym.trim().toLowerCase();

    // const program = await this.programRepo.findByAcronym(normalizedAcronym);
    // if (!program) {
    //   throw new NotFoundException(`Programa con acrónimo '${programAcronym}' no encontrado`);
    // }

    return await this.repo.findAllByProgram(/*program.id*/); // Cambiado aquí
  }
}
