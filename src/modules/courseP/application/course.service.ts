import { Injectable } from '@nestjs/common';
import { CreateCourseDto } from '../presentation/dtos/create-course.dto';
import { UpdateCourseDto } from '../presentation/dtos/update-course.dto';
import { AssignTeacherDto } from '../presentation/dtos/assign-teacher.dto';

import { CreateCourseUseCase } from './use-cases/create-course.use-case';
import { UpdateCourseUseCase } from './use-cases/update-course.use-case';
import { SoftDeleteCourseUseCase } from './use-cases/soft-delete-course.use-case';
import { FindAllCoursesUseCase } from './use-cases/find-all-courses.use-case';
import { FindCoursesByProgramUseCase } from './use-cases/find-courses-by-program.use-case';
import { GetFilteredPublicCourseUseCase } from './use-cases/get-filtered-public-course.use-case';
import { AssignTeacherToCourseUseCase } from './use-cases/assign-teacher-to-course.use-case';
import { UnassignTeacherFromCourseUseCase } from './use-cases/unassing-teacher-from-course.use-case';
import { FindCourseBySlugUseCase } from './use-cases/find-course-by-slug.use-case';
import { GetResourcesByCourseUseCase } from './use-cases/get-resources-by-course.use-case';
import { GetCoursesGroupedByAcademicLevelUseCase } from './use-cases/get-courses-grouped-by-academic-level.use-case';

import { FileResource } from 'src/modules/storage/domain/file-resource.entity';
import { Course } from '../domain/course.entity';

@Injectable()
export class CourseService {
  constructor(
    private readonly createCourseUseCase: CreateCourseUseCase,
    private readonly updateCourseUseCase: UpdateCourseUseCase,
    private readonly softDeleteCourseUseCase: SoftDeleteCourseUseCase,
    private readonly findAllCoursesUseCase: FindAllCoursesUseCase,
    private readonly findCoursesByProgramUseCase: FindCoursesByProgramUseCase,
    private readonly getFilteredPublicCoursesUseCase: GetFilteredPublicCourseUseCase,
    private readonly assignTeacherUseCase: AssignTeacherToCourseUseCase,
    private readonly unassignTeacherUseCase: UnassignTeacherFromCourseUseCase,
    private readonly findBySlugUseCase: FindCourseBySlugUseCase,
    private readonly getResourcesByCourseUseCase: GetResourcesByCourseUseCase,
    private readonly getCoursesGroupedUseCase: GetCoursesGroupedByAcademicLevelUseCase,
  ) {}

  async createCourse(dto: CreateCourseDto, file: Express.Multer.File): Promise<Course> {
    return this.createCourseUseCase.execute(dto, file);
  }

  async updateCourse(
    slug: string,
    programAcronym: string,
    dto: UpdateCourseDto,
    file?: Express.Multer.File,
  ): Promise<Course> {
    return this.updateCourseUseCase.execute({ slug, programAcronym, dto, file });
  }

  async softDeleteCourse(slug: string, programAcronym: string): Promise<Course> {
    return this.softDeleteCourseUseCase.execute({ slug, programAcronym });
  }

  async findAllCourses(page: number, limit: number) {
    return this.findAllCoursesUseCase.execute({ page, limit });
  }

  async findCoursesByProgram(programAcronym: string): Promise<Course[]> {
    return this.findCoursesByProgramUseCase.execute(programAcronym);
  }

  async getFilteredPublicCourses(filters: any) {
    return this.getFilteredPublicCoursesUseCase.execute(filters);
  }

  async assignTeacher(slug: string, programAcronym: string, dto: AssignTeacherDto): Promise<Course> {
    return this.assignTeacherUseCase.execute({ slug, programAcronym, teacherId: dto.teacherId });
  }

  async unassignTeacher(slug: string, programAcronym: string): Promise<Course> {
    return this.unassignTeacherUseCase.execute({ slug, programAcronym });
  }

  async findCourseBySlug(programAcronym: string, slug: string): Promise<Course> {
    return this.findBySlugUseCase.execute({ slug, programAcronym });
  }

  async getResources(slug: string, programAcronym: string): Promise<FileResource[]> {
    return this.getResourcesByCourseUseCase.execute({ slug, programAcronym });
  }

  async getCoursesGroupedByLevel(programAcronym: string, userId: string) {
    return this.getCoursesGroupedUseCase.execute(programAcronym, userId);
  }
}
