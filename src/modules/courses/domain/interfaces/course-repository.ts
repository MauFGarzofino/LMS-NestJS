import { Course } from '../entities/course.entity';
import { Topic } from '../entities/topic.entity';
import { Unit } from '../entities/unit.entity';

export const COURSES_REPOSITORY = 'CoursesRepository';

interface PaginationResult<T> {
	results: T[];
	totalCount: number;
}

export type FindPublicCoursesFilter = {
	majorId?: string;
	name?: string;
	teacherId?: string;
	page?: number;
	limit?: number;
};

export type PublicCourseInfo = {
	name: string;
	description?: string;
	image?: string;
	teacherName: string;
};

/**
 * Contrato del repositorio de cursos.
 * Gestiona cursos, unidades y tópicos embebidos.
 */
export interface CourseServiceInterface {
	/** Devuelve todos los cursos activos con su contenido completo */
	findAll(pagination: {
		page: number;
		limit: number;
	}): Promise<PaginationResult<Course>>;

	/** Devuelve un curso por ID */
	findById(id: string): Promise<Course>;

	/** Crea un nuevo curso */
	create(course: Course, enrollmentCode: string): Promise<Course>;

	/** Actualiza parcialmente un curso */
	update(id: string, course: Partial<Course>): Promise<Course>;

	/** Marca un curso como eliminado (soft delete) */
	softDelete(id: string): Promise<Course>;

	/** Devuelve todos los cursos pertenecientes a una carrera */
	findByMajor(majorId: string): Promise<Course[]>;

	/** Devuelve lista pública de cursos con solo título, descripción e imagen con filtros aplicables */
	findPublicCoursesFiltered(
		filters: FindPublicCoursesFilter,
	): Promise<PaginationResult<PublicCourseInfo>>;

	// === UNIDADES (embedding en Course) ===

	/** Agrega una nueva unidad a un curso */
	addUnit(courseId: string, unit: Unit): Promise<Course>;

	/** Actualiza una unidad específica dentro del curso */
	updateUnit(
		courseId: string,
		unitId: string,
		unit: Partial<Unit>,
	): Promise<Course>;

	/** Elimina una unidad específica del curso */
	removeUnit(courseId: string, unitId: string): Promise<Course>;

	// === TÓPICOS (embedding en Unit) ===

	// 	/** Agrega un tópico a una unidad específica del curso */
	addTopic(courseId: string, unitId: string, topic: Topic): Promise<Course>;

	/** Actualiza un tópico específico */
	updateTopic(
		courseId: string,
		unitId: string,
		topicId: string,
		topic: Partial<Topic>,
	): Promise<Course>;

	/** Elimina un tópico específico de una unidad */
	removeTopic(
		courseId: string,
		unitId: string,
		topicId: string,
	): Promise<Course>;
}
