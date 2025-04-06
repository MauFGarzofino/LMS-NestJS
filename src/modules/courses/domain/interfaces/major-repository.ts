import { Major } from "../entities/major.entity";

export const MAJORS_REPOSITORY = "MajorsRepository";

interface PaginationResult<T> {
    results: T[];
    totalCount: number;
}

/**
 * Contrato del repositorio de carreras (majors).
 * Gestiona carreras y sus configuraciones internas.
 */
export interface MajorServiceInterface {
    /** Devuelve todas las carreras */
    findAll(pagination: { page: number; limit: number }): Promise<PaginationResult<Major>>;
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
}
