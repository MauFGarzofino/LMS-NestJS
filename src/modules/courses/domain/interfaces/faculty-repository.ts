import { Faculty } from '../entities/faculty.entity';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

export const FACULTY_REPOSITORY = 'FacultyRepository';

/**
 * Contrato del repositorio de facultades.
 * Gestiona las unidades académico-administrativas de la universidad.
 */
export interface FacultyRepositoryInterface {
	/** Devuelve todas las facultades con paginación */
	findAll(pagination: { page: number; limit: number }): Promise<PaginationResult<Faculty>>;

	/** Devuelve una facultad por su ID */
	findById(id: string): Promise<Faculty>;

	/** Crea una nueva facultad */
	create(faculty: Faculty): Promise<Faculty>;

	/** Actualiza parcialmente una facultad */
	update(id: string, faculty: Partial<Faculty>): Promise<Faculty>;

	/** Elimina lógicamente una facultad */
	softDelete(id: string): Promise<Faculty>;

	/** Verifica si existe una facultad por nombre corto (sigla) */
	existsByShortName(shortName: string): Promise<boolean>;
}
