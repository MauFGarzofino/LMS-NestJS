import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SubtopicProgress } from '../../domain/subtopic-progress.entity';
import {
  SubtopicProgressRepository as ISubtopicProgressRepository,
  SUBTOPIC_PROGRESS_REPOSITORY,
} from '../../domain/subtopic-progress-repository';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { filterDefinedFields } from 'src/utils/filter-defined-fileds';

@Injectable()
export class SubtopicProgressRepository implements ISubtopicProgressRepository {
  constructor(
    @InjectRepository(SubtopicProgress)
    private readonly repository: Repository<SubtopicProgress>,
  ) {}

  async findAll(page = 1, limit = 10): Promise<PaginationResult<SubtopicProgress>> {
    const skip = (page - 1) * limit;

    const [results, totalCount] = await this.repository.findAndCount({
      skip,
      take: limit,
    });

    return { results, totalCount};
  }

  async findOne(subtopicId: string): Promise<SubtopicProgress> {
    const progress = await this.repository.findOne({ where: { subtopic_id: subtopicId } });
    if (!progress) throw new NotFoundException('SubtopicProgress not found');
    return progress;
  }

  async create(option: Partial<SubtopicProgress>): Promise<SubtopicProgress> {
    const newProgress = this.repository.create(option);
    return this.repository.save(newProgress);
  }

  async update(subtopicId: string, partial: Partial<SubtopicProgress>): Promise<SubtopicProgress> {
    await this.repository.update({ subtopic_id: subtopicId }, filterDefinedFields(partial));
    return this.findOne(subtopicId);
  }

  async delete(subtopicId: string): Promise<SubtopicProgress> {
    const progress = await this.findOne(subtopicId);
    await this.repository.remove(progress);
    return progress;
  }
}