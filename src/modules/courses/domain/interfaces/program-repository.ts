import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { Program } from '../entities/program.entity';

export const PROGRAMS_REPOSITORY = 'ProgramsRepository';

export interface ProgramRepositoryInterface {
	/** Devuelve todos los programas */
	findAll(pagination: { page: number; limit: number }): Promise<PaginationResult<Program>>;

	/** Busca un programa por su ID */
	findById(id: string): Promise<Program>;

	/** Crea un nuevo programa */
	create(program: Program): Promise<Program>;

	/** Actualiza parcialmente un programa */
	update(id: string, program: Partial<Program>): Promise<Program>;

	/** Elimina lógicamente un programa */
	softDelete(id: string): Promise<Program>;

	/** Verifica si existe un programa por su acrónimo único */
	existsByAcronym(acronym: string): Promise<boolean>;

	/** Devuelve los programas en los que el estudiante está inscrito */
	findProgramsByStudent(userId: string): Promise<Array<{ id: string; name: string }>>;

	/** Devuelve opciones simples para selects (id + name) */
	findAllOptions(): Promise<Array<{ id: string; name: string }>>;
}
