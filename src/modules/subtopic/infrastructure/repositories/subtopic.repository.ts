import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Subtopic } from '../../domain/subtopic.entity';
import { SubtopicRepository as ISubtopicRepository } from '../../domain/subtopic-repository';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { filterDefinedFields } from 'src/utils/filter-defined-fileds';

@Injectable()
export class SubtopicRepository implements ISubtopicRepository {
  constructor(
    @InjectRepository(Subtopic)
    private readonly repository: Repository<Subtopic>,
  ) {}

  async findAll(page = 1, limit = 10): Promise<PaginationResult<Subtopic>> {
    const skip = (page - 1) * limit;
    const [results, totalCount] = await this.repository.findAndCount({
      skip,
      take: limit,
      order: { order: 'ASC' }, // Ordenamos por el campo 'order'
    });
    return { results, totalCount };
  }

  async findByTopicId(
    topicId: string,
    page = 1,
    limit = 10,
  ): Promise<PaginationResult<Subtopic>> {
    const skip = (page - 1) * limit;
    const [results, totalCount] = await this.repository.findAndCount({
      where: { topicId },
      skip,
      take: limit,
      order: { order: 'ASC' },
    });
    return { results, totalCount };
  }

  async findOne(id: string): Promise<Subtopic> {
    const subtopic = await this.repository.findOne({ where: { id } });
    if (!subtopic) {
      throw new NotFoundException(`Subtopic with ID "${id}" not found`);
    }
    return subtopic;
  }

  async create(subtopic: Partial<Subtopic>): Promise<Subtopic> {
    const newSubtopic = this.repository.create(subtopic);
    return await this.repository.save(newSubtopic);
  }

  async update(id: string, partial: Partial<Subtopic>): Promise<Subtopic> {
    // Usamos la utilidad para asegurar que no se actualicen campos con 'undefined'
    const filteredData = filterDefinedFields(partial);
    if (Object.keys(filteredData).length === 0) {
      return this.findOne(id); // No hay nada que actualizar
    }
    await this.repository.update(id, filteredData);
    return this.findOne(id);
  }

  async delete(id: string): Promise<Subtopic> {
    const subtopic = await this.findOne(id); // Reutilizamos findOne para verificar que existe
    await this.repository.remove(subtopic);
    return subtopic;
  }
}