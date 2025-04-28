import { UnitProgress } from '../entities/unit-progress.entity';

/**
 * Interfaz para el repositorio de progreso de unidades.
 *
 * @method markUnitCompleted
 * Marca una unidad como completada en el documento progreso especificado.
 *
 * @param progressId - El identificador único del progreso.
 * @param unitId - El identificador único de la unidad.
 * @returns Una promesa que resuelve con el progreso de la unidad completada o `null` si no se encuentra.
 */
export interface UnitProgressRepositoryInterface {
	markUnitCompleted(
		progressId: string,
		unitId: string,
	): Promise<UnitProgress | null>;
}
