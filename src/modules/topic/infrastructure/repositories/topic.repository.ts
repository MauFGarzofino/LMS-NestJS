import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Topic } from '../../domain/topic.entity';
import { TopicRepository as ITopicRepository } from '../../domain/topic-repository';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { filterDefinedFields } from 'src/utils/filter-defined-fileds';

@Injectable()
export class TopicRepository implements ITopicRepository {
  constructor(
    @InjectRepository(Topic)
    private readonly repository: Repository<Topic>,
  ) {}

  async create(topic: Partial<Topic>): Promise<Topic> {
    const newTopic = this.repository.create(topic);
    return await this.repository.save(newTopic);
  }

  async findByUnidadId(unidadId: string, page = 1, limit = 10): Promise<PaginationResult<Topic>> {
    const skip = (page - 1) * limit;
    const [results, totalCount] = await this.repository.findAndCount({
      where: { unidadId },
      skip,
      take: limit,
      order: { order: 'ASC' },
    });
    return { results, totalCount };
  }
  
  async findOne(id: string): Promise<Topic> {
    const topic = await this.repository.findOne({ where: { id } });
    if (!topic) {
      throw new NotFoundException(`Topic with ID "${id}" not found`);
    }
    return topic;
  }

  async update(id: string, partial: Partial<Topic>): Promise<Topic> {
    const filteredData = filterDefinedFields(partial);
    if (Object.keys(filteredData).length === 0) return this.findOne(id);
    await this.repository.update(id, filteredData);
    return this.findOne(id);
  }

  async delete(id: string): Promise<Topic> {
    const topic = await this.findOne(id);
    await this.repository.remove(topic);
    return topic;
  }
}