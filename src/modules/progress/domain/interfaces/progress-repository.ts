import { Progress } from '../entities/progress.entity';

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
	findByUserAndCourse(userId: string, courseId: string): Promise<Progress | null>;

	addUnlockedTopic(userId: string, courseId: string, unitId: string, topicId: string): Promise<Progress>;

	markSubtopicAsCompleted(
		userId: string,
		courseId: string,
		unitId: string,
		topicId: string,
		subtopicId: string,
	): Promise<Progress>;

	setAccessState(userId: string, courseId: string, state: 'activo' | 'inactivo'): Promise<void>;

	deleteProgress(userId: string, courseId: string): Promise<void>;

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
	 * Obtiene todos los progresos de un estudiante
	 */
	findByUser(userId: string, programId?: string): Promise<Progress[]>;
}
