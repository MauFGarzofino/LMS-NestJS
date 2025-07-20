import { Unidad } from './unidad.entity';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

export const UNIDADES_REPOSITORY = 'UnidadesRepository';

export interface UnidadRepository {
  create(unidad: Partial<Unidad>): Promise<Unidad>;
  findAll(page: number, limit: number): Promise<PaginationResult<Unidad>>;
  findByCourseId(courseId: string, page: number, limit: number): Promise<PaginationResult<Unidad>>;
  findOne(id: string): Promise<Unidad>;
  update(id: string, unidad: Partial<Unidad>): Promise<Unidad>;
  delete(id: string): Promise<Unidad>;
}