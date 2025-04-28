import { TopicProgress } from '../entities/topic-progress.entity';

/**
 * Interfaz para el repositorio de progreso de temas.
 * 
 * @method markTopicCompleted
 * Marca un tema como completado para un progreso específico.
 * 
 * @param progressId - El identificador único del progreso.
 * @param unitId - El identificador único de la unidad.
 * @param topicId - El identificador único del tema.
 * @param score - (Opcional) La puntuación obtenida en el tema.
 * 
 * @returns Una promesa que resuelve con el progreso del tema actualizado o `null` si no se encuentra.
 */
export interface TopicProgressRepositoryInterface {
	markTopicCompleted(
		progressId: string,
		unitId: string,
		topicId: string,
		score?: number,
	): Promise<TopicProgress | null>;
}
