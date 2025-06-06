import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { Course } from '../entities/course.entity';
import { FindPublicCoursesFilter } from 'src/utils/types/filters/find-public-courses-filter.type';
import { PublicCourseInfo } from 'src/utils/types/public-course-info.type';
import { EnrollmentCode } from '../entities/enrollment-code.entity';
import { LiteCourseInfo } from '../value-objects/lite-course-info';

export interface CourseRepositoryInterface {
	/** Devuelve todos los cursos activos con su contenido completo */
	findAll(pagination: { page: number; limit: number }): Promise<PaginationResult<Course>>;

	/** Devuelve un curso por ID */
	findById(id: string): Promise<Course>;

	/** Crea un nuevo curso */
	create(course: Course, enrollmentCode: string): Promise<Course>;

	/** Actualiza parcialmente un curso */
	update(id: string, course: Partial<Course>): Promise<Course>;

	/** Marca un curso como eliminado (soft delete) */
	softDelete(id: string): Promise<Course>;

	/** Devuelve todos los cursos pertenecientes a una carrera */
	findByMajor(programId: string): Promise<Course[]>;

	/** Devuelve lista pública de cursos con solo título, descripción e imagen con filtros aplicables */
	findPublicCoursesFiltered(filters: FindPublicCoursesFilter): Promise<PaginationResult<PublicCourseInfo>>;

	/** Búsqueda del documento EnrollmentCode por código de inscripción */
	findEnrollmentCodeByCode(code: string): Promise<EnrollmentCode | null>;

	/** Búsqueda de cursos por múltiples ids */
	findManyByIds(coursesIds: string[]): Promise<LiteCourseInfo[]>;

	/** Asigna un docente a un curso */
	assignTeacher(courseId: string, teacherId: string): Promise<Course>;

	/** Desasigna (elimina) al docente de un curso */
	unassignTeacher(courseId: string): Promise<Course>;

	/** Devuelve los cursos agrupados por nivel académico (semestre/módulo) según el tipo de programa */
	findGroupedByAcademicLevel(programId: string): Promise<{
		groupBy: string;
		data: {
			academicLevel: number;
			courses: LiteCourseInfo[];
		}[];
	}>;
}
