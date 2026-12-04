import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { COURSE_REPOSITORY, CourseRepository } from 'src/modules/courseP/domain/course.repository';
import { PROGRAMS_REPOSITORY, IProgramsRepository } from 'src/modules/program/domain/program-repository';
import { LiteCourseInfo } from 'src/modules/courseP/domain/value-objects/lite-course-info';
import { PROGRESS_REPOSITORY, ProgressRepository } from 'src/modules/progressP/domain/progress-repository';

@Injectable()
export class GetCoursesGroupedByAcademicLevelUseCase {
  constructor(
    @Inject(COURSE_REPOSITORY)
    private readonly courseRepo: CourseRepository,

    @Inject(PROGRAMS_REPOSITORY)
    private readonly programRepo: IProgramsRepository,

    @Inject(PROGRESS_REPOSITORY)
    private readonly progressRepo: ProgressRepository,
  ) {}

  async execute(programAcronym: string, studentId: string): Promise<{
    studyModality: string;
    data: {
      academicLevel: number;
      courses: LiteCourseInfo[];
    }[];
  }> {
    const program = await this.programRepo.findByAcronym(programAcronym.trim().toLowerCase());
    if (!program || !program.isActive) {
      throw new NotFoundException('Programa académico no encontrado o inactivo.');
    }

    const groupedCourses = await this.courseRepo.findGroupedByAcademicLevel(program.id);
    if (!groupedCourses) {
      throw new NotFoundException('Cursos no encontrados para el programa académico.');
    }
    if (!groupedCourses.data || groupedCourses.data.length === 0) {
      return {
        studyModality: groupedCourses.studyModality,
        data: [],
      };
    }
    const courseIdMap = new Map<string, LiteCourseInfo>();
    for (const group of groupedCourses.data) {
      for (const course of group.courses) {
        const courseId = (course as any).id;
        if (courseId) {
          courseIdMap.set(courseId, course);
        }
      }
    }

    const progressMap = await this.progressRepo.getProgressByUserAndCourseIds(
      studentId,
      Array.from(courseIdMap.keys()),
    );

    for (const [courseId, course] of courseIdMap.entries()) {
      course.progress = progressMap[courseId] ?? 0;
      delete (course as any).id;
    }

    return {
      studyModality: groupedCourses.studyModality,
      data: groupedCourses.data,
    };
  }
}