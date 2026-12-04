// src/module/unitprogress/domain/unit-progress.repository.ts

import { UnitProgress } from './unit-progress.entity';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
export const UNIT_PROGRESS_REPOSITORY = 'UNIT_PROGRESS_REPOSITORY';
export interface UnitProgressRepository {
  findAll(page?: number, limit?: number): Promise<PaginationResult<UnitProgress>>;

  findOne(unitId: string): Promise<UnitProgress>;

  create(option: Partial<UnitProgress>): Promise<UnitProgress>;

  update(unitId: string, partial: Partial<UnitProgress>): Promise<UnitProgress>;

  delete(unitId: string): Promise<void>;

  // Si decides usar estos métodos descoméntalos y agrega su implementación en el repositorio
  // findByUnitIdAndProgressId?(unitId: string, progressId: string): Promise<UnitProgress | null>;

  // findAllByProgressId?(progressId: string): Promise<UnitProgress[]>;
}
