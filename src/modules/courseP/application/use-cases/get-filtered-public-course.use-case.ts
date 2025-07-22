import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { COURSE_REPOSITORY, CourseRepository } from 'src/modules/courseP/domain/course.repository';
//import { PROGRAMS_REPOSITORY, ProgramRepositoryInterface } from 'src/modules/program/domain/program.repository';
import { FindPublicCoursesFilterDto } from 'src/modules/courseP/presentation/dtos/find-public-courses-filter.dto';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { PublicCourseInfo } from 'src/utils/types/public-course-info.type';

@Injectable()
export class GetFilteredPublicCourseUseCase {
  constructor(
    @Inject(COURSE_REPOSITORY)
    private readonly courseRepo: CourseRepository,

    // @Inject(PROGRAMS_REPOSITORY)
    // private readonly programRepo: ProgramRepositoryInterface,
  ) {}

  async execute(filters: FindPublicCoursesFilterDto): Promise<PaginationResult<PublicCourseInfo>> {
    let programId: string | undefined = undefined;

    // if (filters?.programAcronym) {
    //   const program = await this.programRepo.findByAcronym(filters.programAcronym);
    //   if (!program) throw new NotFoundException('Programa no encontrado');
    //   programId = program.id;
    // }

    const queryFilters = {
      programId,
      name: filters.name,
      teacherId: filters.teacherId,
      page: filters.page,
      limit: filters.limit,
    };

    return await this.courseRepo.findPublicCoursesFiltered(queryFilters);
  }
}