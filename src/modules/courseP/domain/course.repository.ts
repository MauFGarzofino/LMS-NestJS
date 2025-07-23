import { Course } from './course.entity';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { FindPublicCoursesFilter } from 'src/utils/types/filters/find-public-courses-filter.type';
import { PublicCourseInfo } from 'src/utils/types/public-course-info.type';
import { EnrollmentCode } from 'src/modules/enrollmentcode/domain/enrollment-code.entity';
import { LiteCourseInfo } from './value-objects/lite-course-info';
export const COURSE_REPOSITORY = 'COURSE_REPOSITORY';

export interface CourseRepository {
  /** Devuelve todos los cursos activos con su contenido completo (con paginación) */
  findAll(pagination: { page: number; limit: number }): Promise<PaginationResult<Course>>;

  /** Devuelve un curso por su ID */
  findById(id: string): Promise<Course | null>;

  /** Devuelve un curso por su slug y el ID del programa */
  findBySlugAndProgramId(slug: string, programId: string): Promise<Course | null>;

  /** Crea un nuevo curso con su código de inscripción */
  create(course: Course, enrollmentCode: string): Promise<Course>;

  /** Actualiza parcialmente un curso existente */
  update(id: string, course: Partial<Course>): Promise<Course>;

  /** Devuelve todos los cursos de un programa (sin paginación) */
  findByProgram(programId: string): Promise<Course[]>;

  /** Devuelve cursos públicos filtrados para mostrar en la página pública */
  findPublicCoursesFiltered(filters: FindPublicCoursesFilter): Promise<PaginationResult<PublicCourseInfo>>;

  /** Busca un código de inscripción por su valor */
  findEnrollmentCodeByCode(code: string): Promise<EnrollmentCode | null>;


  /** Devuelve varios cursos por sus IDs, con formato resumido (LiteCourseInfo) */
  findManyByIds(coursesIds: string[]): Promise<Course[]>;

  /** Asigna un docente a un curso */
  assignTeacher(courseId: string, teacherId: string): Promise<Course>;

  /** Desasigna al docente de un curso */
  unassignTeacher(courseId: string): Promise<Course>;

  /** Devuelve cursos agrupados por nivel académico según la modalidad de estudio */
  findGroupedByAcademicLevel(programId: string): Promise<{
    studyModality: string;
    data: {
      academicLevel: number;
      courses: LiteCourseInfo[];
    }[];
  }>;
}
