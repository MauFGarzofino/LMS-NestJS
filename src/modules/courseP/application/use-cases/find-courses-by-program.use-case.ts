import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courseP/domain/course.entity';
import {
  COURSE_REPOSITORY,
  CourseRepository,
} from 'src/modules/courseP/domain/course.repository';
import {
  PROGRAMS_REPOSITORY,
  IProgramsRepository,
} from 'src/modules/program/domain/program-repository';

@Injectable()
export class FindCoursesByProgramUseCase {
  constructor(
    @Inject(COURSE_REPOSITORY)
    private readonly repo: CourseRepository,

    @Inject(PROGRAMS_REPOSITORY)
    private readonly programRepo: IProgramsRepository,
  ) {}

  async execute(programAcronym: string): Promise<Course[]> {
    const normalizedAcronym = programAcronym.trim().toLowerCase();

    const program = await this.programRepo.findByAcronym(normalizedAcronym);
    if (!program) {
      throw new NotFoundException(`Programa con acrónimo '${programAcronym}' no encontrado`);
    }

    return await this.repo.findByProgram(program.id);
  }
}
