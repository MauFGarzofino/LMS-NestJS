import { SidebarCourseDto } from '../../presentation/dtos/side-bar/side-bar-courses.dto';
import { Progress } from '../entities/progress.entity';

export const PROGRESS_REPOSITORY = 'ProgressRepository';

export interface ProgressRepositoryInterface {
	// Crear el progreso al inscribirse a un curso
	createProgress(params: { userId: string; courseId: string; programId: string }): Promise<Progress>;

	update(progress: Progress): Promise<void>;

	// Obtener el progreso de un estudiante en un curso específico
	getProgressByUserAndCourse(userId: string, courseId: string): Promise<Progress | null>;

	// Obtener todos los progresos de un estudiante
	getAllProgressesByUser(userId: string): Promise<Progress[]>;

	// Marcar un subtópico como completado, validando progreso secuencial
	markSubtopicAsCompleted(
		userId: string,
		courseId: string,
		unitId: string,
		topicId: string,
		subtopicId: string,
	): Promise<Progress>;

	existsByUserAndCourse(userId: string, courseId: string): Promise<boolean>;

	getProgressByUserAndCourseIds(userId: string, courseIds: string[]): Promise<Record<string, number>>;

	findSidebarProgressByProgramAcronym(userId: string, programAcronym: string): Promise<SidebarCourseDto[]>;
}
