import { Inject, Injectable } from '@nestjs/common';
import { Topic } from '../domain/topic.entity';
import { TOPICS_REPOSITORY, TopicRepository } from '../domain/topic-repository';
import { CreateTopicDto } from '../presentation/dtos/create-topic.dto';
import { UpdateTopicDto } from '../presentation/dtos/update-topic.dto';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

@Injectable()
export class TopicService {
  constructor(
    @Inject(TOPICS_REPOSITORY)
    private readonly topicRepo: TopicRepository,
  ) {}

  async create(dto: CreateTopicDto): Promise<Topic> {
    const topic = new Topic(dto);
    return await this.topicRepo.create(topic);
  }

  async findByUnidadId(unidadId: string, page = 1, limit = 10): Promise<PaginationResult<Topic>> {
    return this.topicRepo.findByUnidadId(unidadId, page, limit);
  }

  async findOne(id: string): Promise<Topic> {
    return this.topicRepo.findOne(id);
  }

  async update(id: string, dto: UpdateTopicDto): Promise<Topic> {
    return this.topicRepo.update(id, dto);
  }

  async delete(id: string): Promise<Topic> {
    return this.topicRepo.delete(id);
  }
}