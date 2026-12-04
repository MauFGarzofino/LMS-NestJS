import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { Program } from './program.entity';

export const PROGRAMS_REPOSITORY = 'IProgramsRepository';

export interface IProgramsRepository {
    /** Devuelve todos los programas */
    findAll(pagination: { page: number; limit: number }): Promise<PaginationResult<Program>>;

    /** Busca un programa por su id */
    findById(id: string): Promise<Program>;

    /** Crea un nuevo programa */
    create(program: Program): Promise<Program>;

    /** Actualiza un programa por su acrónimo */
    update(acronym: string, changes: Partial<Program>): Promise<Program>;

    /** Elimina lógicamente un programa por su id */
    softDelete(code: string): Promise<Program>;

    /** Verifica si existe un programa por su acrónimo único */
    existsByAcronym(acronym: string): Promise<boolean>;

    /** Devuelve los programas en los que el estudiante está inscrito */
    findProgramsByStudent(userId: string): Promise<Array<{ acronym: string; name: string }>>;

    /** Devuelve opciones simples para selects (acronym + name) */
    findAllOptions(): Promise<Array<{ acronym: string; name: string }>>;

    /** Busca un programa por su código */
    findByAcronym(acronym: string): Promise<Program | null>;
}
