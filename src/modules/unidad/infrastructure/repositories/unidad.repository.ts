import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Unidad } from '../../domain/unidad.entity';
import { UnidadRepository as IUnidadRepository } from '../../domain/unidad-repository';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { filterDefinedFields } from 'src/utils/filter-defined-fileds';

@Injectable()
export class UnidadRepository implements IUnidadRepository {
  constructor(
    @InjectRepository(Unidad)
    private readonly repository: Repository<Unidad>,
  ) {}

  async create(unidad: Partial<Unidad>): Promise<Unidad> {
    const newUnidad = this.repository.create(unidad);
    return await this.repository.save(newUnidad);
  }
  
  // No implementado en el servicio, pero aquí estaría la implementación de un findAll general
  async findAll(page = 1, limit = 10): Promise<PaginationResult<Unidad>> {
    const skip = (page - 1) * limit;
    const [results, totalCount] = await this.repository.findAndCount({ skip, take: limit, order: { order: 'ASC' } });
    return { results, totalCount };
  }

  async findByCourseId(courseId: string, page = 1, limit = 10): Promise<PaginationResult<Unidad>> {
    const skip = (page - 1) * limit;
    const [results, totalCount] = await this.repository.findAndCount({
      where: { courseId },
      skip,
      take: limit,
      order: { order: 'ASC' },
    });
    return { results, totalCount };
  }
  
  async findOne(id: string): Promise<Unidad> {
    const unidad = await this.repository.findOne({ where: { id } });
    if (!unidad) {
      throw new NotFoundException(`Unidad with ID "${id}" not found`);
    }
    return unidad;
  }

  async update(id: string, partial: Partial<Unidad>): Promise<Unidad> {
    const filteredData = filterDefinedFields(partial);
    if (Object.keys(filteredData).length === 0) return this.findOne(id);
    await this.repository.update(id, filteredData);
    return this.findOne(id);
  }

  async delete(id: string): Promise<Unidad> {
    const unidad = await this.findOne(id);
    await this.repository.remove(unidad);
    return unidad;
  }
}