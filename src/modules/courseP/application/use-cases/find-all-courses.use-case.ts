import { Inject, Injectable } from '@nestjs/common';
import { Course } from 'src/modules/courseP/domain/course.entity';
import { COURSE_REPOSITORY, CourseRepository } from 'src/modules/courseP/domain/course.repository';

@Injectable()
export class FindAllCoursesUseCase {
  constructor(
    @Inject(COURSE_REPOSITORY)
    private readonly courseRepo: CourseRepository,
  ) {}

  async execute(params: { page: number; limit: number }): Promise<{
    results: Course[];
    totalCount: number;
  }> {
    return this.courseRepo.findAll(params);
  }
}
