import { Inject, Injectable } from '@nestjs/common';
import {
  COURSE_REPOSITORY,
  CourseRepository,
} from 'src/modules/courseP/domain/course.repository';
import { LiteCourseInfo } from 'src/modules/courseP/domain/value-objects/lite-course-info';
import { Course } from 'src/modules/courseP/domain/course.entity';

@Injectable()
export class FindManyByIdsUseCase {
  constructor(
    @Inject(COURSE_REPOSITORY)
    private readonly repo: CourseRepository,
  ) {}

  async execute(courseIds: string[]): Promise<LiteCourseInfo[]> {
    const courses = await this.repo.findManyByIds(courseIds);

    const liteCourses = courses.map(
      (course) =>
        new LiteCourseInfo({
          id: course.id,
          name: course.name,
          slug: course.slug,
          description: course.description,
          headerImage: course.headerImage,
          academicLevel: course.academicLevel,
          academicPeriod: course.academicPeriod,
          progress: course.progresses?.length ?? 0,
        }),
    );

    return liteCourses;
  }
}