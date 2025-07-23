import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository, ILike } from 'typeorm';

import { Course } from '../../domain/course.entity';
import { CourseRepository } from '../../domain/course.repository';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { FindPublicCoursesFilter } from 'src/utils/types/filters/find-public-courses-filter.type';
import { PublicCourseInfo } from 'src/utils/types/public-course-info.type';
import { LiteCourseInfo } from '../../domain/value-objects/lite-course-info';
import { EnrollmentCode } from 'src/modules/enrollmentcode/domain/enrollment-code.entity';

@Injectable()
export class CourseRepositoryImpl implements CourseRepository {
  constructor(
    @InjectRepository(Course)
    private readonly repository: Repository<Course>,
    @InjectRepository(EnrollmentCode)
    private readonly enrollmentCodeRepo: Repository<EnrollmentCode>,
  ) { }


  async findAll(pagination: { page: number; limit: number }): Promise<PaginationResult<Course>> {
    const page = pagination.page ?? 1;
    const limit = pagination.limit ?? 10;

    const [results, total] = await this.repository.findAndCount({
      where: { isActive: true },
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return { results, totalCount: total };
  }

  async findByProgram(programId: string): Promise<Course[]> {
    return await this.repository.find({
      where: { programId, isActive: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<Course | null> {
    return await this.repository.findOne({
      where: { id },
      relations: ['units', 'teacher'],
    });
  }

  async findBySlugAndProgramId(slug: string, programId: string): Promise<Course | null> {
    return await this.repository.findOne({
      where: { slug, programId },
      relations: ['units', 'teacher'],
    });
  }

  async create(course: Course, _enrollmentCode: string): Promise<Course> {
    // La lógica del código de inscripción está fuera del repositorio
    return this.repository.save(course);
  }

  async update(id: string, course: Partial<Course>): Promise<Course> {
    await this.repository.update(id, course);
    const updated = await this.repository.findOneBy({ id });
    if (!updated) throw new NotFoundException('Curso no encontrado');
    return updated;
  }

  async findPublicCoursesFiltered(
    filters: FindPublicCoursesFilter,
  ): Promise<PaginationResult<PublicCourseInfo>> {
    const page = filters.page ?? 1;
    const limit = filters.limit ?? 10;

    const where: any = { isActive: true };

    if (filters.name) {
      where.name = ILike(`%${filters.name}%`);
    }

    if (filters.programId) {
      where.programId = filters.programId;
    }

    if (filters.teacherId) {
      where.teacherId = filters.teacherId;
    }

    const [courses, totalCount] = await this.repository.findAndCount({
      where,
      take: limit,
      skip: (page - 1) * limit,
      order: { createdAt: 'DESC' },
    });

    const results: PublicCourseInfo[] = courses.map((course) => ({
      id: course.id,
      name: course.name,
      slug: course.slug,
      description: course.description,
      headerImage: course.headerImage,
    }));

    return {
      results,
      totalCount,
    };
  }

  async findManyByIds(courseIds: string[]): Promise<Course[]> {
    const courses = await this.repository.find({
      where: { id: In(courseIds) },
      relations: ['progresses'], // Esto carga también los progresos si existen
    });

    return courses;
  }

  async assignTeacher(courseId: string, teacherId: string): Promise<Course> {
    const course = await this.findById(courseId);
    if (!course) throw new NotFoundException('Curso no encontrado');

    course.teacherId = teacherId;
    return this.repository.save(course);
  }

  async unassignTeacher(courseId: string): Promise<Course> {
    const course = await this.findById(courseId);
    if (!course) throw new NotFoundException('Curso no encontrado');

    course.teacherId = undefined;
    return this.repository.save(course);
  }

  async findGroupedByAcademicLevel(programId: string): Promise<{
    studyModality: string;
    data: {
      academicLevel: number;
      courses: LiteCourseInfo[];
    }[];
  }> {
    const courses = await this.repository.find({
      where: { programId, isActive: true },
      relations: ['program'],
      order: { academicLevel: 'ASC' },
    });

    const grouped = new Map<number, LiteCourseInfo[]>();

    for (const course of courses) {
      if (!grouped.has(course.academicLevel)) {
        grouped.set(course.academicLevel, []);
      }

      grouped.get(course.academicLevel)!.push(
        new LiteCourseInfo({
          id: course.id,
          name: course.name,
          slug: course.slug,
          description: course.description,
          headerImage: course.headerImage,
          academicLevel: course.academicLevel,
          academicPeriod: course.academicPeriod,
          progress: 0,
        }),
      );
    }

    const data = Array.from(grouped.entries()).map(([academicLevel, courses]) => ({
      academicLevel,
      courses,
    }));

    const studyModality = courses[0]?.program?.studyModality ?? 'desconocida';

    return {
      studyModality,
      data,
    };
  }

  async findEnrollmentCodeByCode(code: string): Promise<EnrollmentCode | null> {
    return await this.enrollmentCodeRepo.findOne({
      where: { code },
    });
  }
}
