// src/modules/courseP/presentation/mappers/course.mapper.ts

import { plainToInstance } from 'class-transformer';
import { GetCourseDto } from '../dtos/get-course.dto';
import { PublicCourseDto } from '../dtos/public-course.dto';
import { Course } from '../../domain/course.entity';
import { GetUnidadDto } from 'src/modules/unidad/presentation/dtos/get-unidad.dto';

export class CourseMapper {
  static toGetCourseDto(course: Course): GetCourseDto {
    return plainToInstance(GetCourseDto, {
      id: course.id,
      slug: course.slug,
      name: course.name,
      description: course.description,
      headerImage: course.headerImage,
      isActive: course.isActive,
      programId: course.programId,
      teacherId: course.teacherId,
      enrollmentCode: course.enrollmentCodeEntity?.code ?? '',
      academicLevel: course.academicLevel,
      academicPeriod: course.academicPeriod,
      units: course.unidades?.map((unit) =>
        plainToInstance(GetUnidadDto, {
          id: unit.id,
          title: unit.title,
          slug: unit.slug,
          description: unit.description,
          order: unit.order,
          courseId: unit.courseId,
        }),
      ) ?? [],
      createdAt: course.createdAt,
      updatedAt: course.updatedAt,
      evaluationCriteria: course.evaluationCriteria,
    });
  }

  static toPublicCourseDto(course: Course): PublicCourseDto {
    return plainToInstance(PublicCourseDto, {
      id: course.id,
      slug: course.slug,
      name: course.name,
      description: course.description,
      headerImage: course.headerImage,
    });
  }

  static toPublicCourseDtoList(courses: Course[]): PublicCourseDto[] {
    return courses.map(course => this.toPublicCourseDto(course));
  }
}

// Exportar funciones simples para usar en controller fácilmente

export const mapToGetCourseDto = (course: Course): GetCourseDto =>
  CourseMapper.toGetCourseDto(course);

export const mapToPublicCourseDto = (course: Course): PublicCourseDto =>
  CourseMapper.toPublicCourseDto(course);
