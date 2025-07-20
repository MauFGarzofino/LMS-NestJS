import { Inject, Injectable } from '@nestjs/common';
import { Unidad } from '../domain/unidad.entity';
import { UNIDADES_REPOSITORY, UnidadRepository } from '../domain/unidad-repository';
import { CreateUnidadDto } from '../presentation/dtos/create-unidad.dto';
import { UpdateUnidadDto } from '../presentation/dtos/update-unidad.dto';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

@Injectable()
export class UnidadService {
  constructor(
    @Inject(UNIDADES_REPOSITORY)
    private readonly unidadRepo: UnidadRepository,
  ) {}

  async create(dto: CreateUnidadDto): Promise<Unidad> {
    const unidad = new Unidad(dto);
    return await this.unidadRepo.create(unidad);
  }

  async findByCourseId(courseId: string, page = 1, limit = 10): Promise<PaginationResult<Unidad>> {
    return this.unidadRepo.findByCourseId(courseId, page, limit);
  }

  async findOne(id: string): Promise<Unidad> {
    return this.unidadRepo.findOne(id);
  }

  async update(id: string, dto: UpdateUnidadDto): Promise<Unidad> {
    return this.unidadRepo.update(id, dto);
  }

  async delete(id: string): Promise<Unidad> {
    return this.unidadRepo.delete(id);
  }
}