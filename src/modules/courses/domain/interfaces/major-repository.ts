import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { Major } from '../entities/major.entity';

export const MAJORS_REPOSITORY = 'MajorsRepository';

/**
 * Contrato del repositorio de carreras (majors).
 * Gestiona carreras y sus configuraciones internas.
 */
export interface MajorServiceInterface {
	/** Devuelve todas las carreras */
	findAll(pagination: {
		page: number;
		limit: number;
	}): Promise<PaginationResult<Major>>;
	/** Busca una carrera por su ID */
	findById(id: string): Promise<Major>;

	/** Crea una nueva carrera */
	create(major: Major): Promise<Major>;

	/** Actualiza parcialmente una carrera */
	update(id: string, major: Partial<Major>): Promise<Major>;

	/** Elimina lógicamente una carrera */
	softDelete(id: string): Promise<Major>;

	/** Verifica si existe una carrera por su código único */
	existsByCode(code: string): Promise<boolean>;

	/** Devuelve las carreras en las que el estudiante está inscrito */
	findMajorsByStudent(
		userId: string,
	): Promise<Array<{ id: string; name: string }>>;
}
