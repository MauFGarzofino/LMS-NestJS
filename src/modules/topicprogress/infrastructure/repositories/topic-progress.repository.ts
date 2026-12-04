import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TopicProgress } from '../../domain/topic-progress.entity';
import { 
  TopicProgressRepository as ITopicProgressRepository,
  TOPIC_PROGRESS_REPOSITORY
} from '../../domain/topic-progress.repository';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { filterDefinedFields } from 'src/utils/filter-defined-fileds';

@Injectable()
export class TopicProgressRepositoryImpl implements ITopicProgressRepository {
  constructor(
    @InjectRepository(TopicProgress)
    private readonly repository: Repository<TopicProgress>,
  ) {}

  async findAll(page = 1, limit = 10): Promise<PaginationResult<TopicProgress>> {
    const skip = (page - 1) * limit;

    const [results, totalCount] = await this.repository.findAndCount({
      skip,
      take: limit,
    });

    return { results, totalCount };
  }

  async findOne(topicId: string): Promise<TopicProgress> {
    const progress = await this.repository.findOne({ where: { topic_id: topicId } });
    if (!progress) throw new NotFoundException('TopicProgress not found');
    return progress;
  }

  async create(option: Partial<TopicProgress>): Promise<TopicProgress> {
    const newProgress = this.repository.create(option);
    return this.repository.save(newProgress);
  }

  async update(topicId: string, partial: Partial<TopicProgress>): Promise<TopicProgress> {
    await this.repository.update({ topic_id: topicId }, filterDefinedFields(partial));
    return this.findOne(topicId);
  }

  async delete(topicId: string): Promise<TopicProgress> {
    const progress = await this.findOne(topicId);
    await this.repository.remove(progress);
    return progress;
  }
}

