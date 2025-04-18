import { EnrolledCourseProgress } from 'src/utils/types/enrolled-courses-progress';
import { Progress } from '../entities/progress.entity';

/**
 * Interfaz para el repositorio de progreso.
 */
export interface ProgressRepositoryInterface {
	/**
	 * Crea una nueva entidad de progreso.
	 * @param progress - La entidad de progreso que se va a crear.
	 * @returns Una promesa que resuelve con la entidad de progreso creada.
	 */
	createProgress(progress: Progress): Promise<Progress>;

	/**
	 * Busca una entidad de progreso por el ID del usuario y el ID del curso.
	 * @param userId - El ID del usuario.
	 * @param courseId - El ID del curso.
	 * @returns Una promesa que resuelve con la entidad de progreso si se encuentra, o null en caso contrario.
	 */
	findByUserAndCourse(
		userId: string,
		courseId: string,
	): Promise<Progress | null>;

	/**
	 * Recupera todas las entidades de progreso asociadas a un curso específico.
	 * @param courseId - El ID del curso.
	 * @returns Una promesa que resuelve con un arreglo de entidades de progreso.
	 */
	findAllByCourse(courseId: string): Promise<Progress[]>;

	/**
	 * Actualiza una entidad de progreso existente.
	 * @param progress - La entidad de progreso que se va a actualizar.
	 * @returns Una promesa que resuelve con la entidad de progreso actualizada.
	 */
	updateProgress(progress: Progress): Promise<Progress>;

	/**
	 * Busca una entidad de progreso por su ID.
	 * @param progressId - El ID de la entidad de progreso.
	 * @returns Una promesa que resuelve con la entidad de progreso si se encuentra, o null en caso contrario.
	 */
	findById(progressId: string): Promise<Progress | null>;

	/**
	 * Verifica si existe una entidad de progreso para un usuario y curso específicos.
	 * @param userId - El ID del usuario.
	 * @param courseId - El ID del curso.
	 * @returns Una promesa que resuelve con true si la entidad de progreso existe, o false en caso contrario.
	 */
	existsByUserAndCourse(userId: string, courseId: string): Promise<boolean>;

	/**
	 * Obtiene todos los progresos del usuario con información del curso.
	 * Incluye nombre, imagen, descripción, docente y estado del curso.
	 */
	getStudentEnrolledCourses(userId: string): Promise<EnrolledCourseProgress[]>;
}
