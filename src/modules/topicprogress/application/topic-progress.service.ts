import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { TopicProgress } from '../domain/topic-progress.entity';
import { 
  TopicProgressRepository,
  TOPIC_PROGRESS_REPOSITORY
} from '../domain/topic-progress.repository';
import { CreateTopicProgressDto } from '../presentation/dtos/create-topic-progress.dto';
import { UpdateTopicProgressDto } from '../presentation/dtos/update-topic-progress.dto';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
@Injectable()
export class TopicProgressService {
  constructor(
    @Inject(TOPIC_PROGRESS_REPOSITORY)
    private readonly topicProgressRepository: TopicProgressRepository,
  ) {}

  async findAll(page = 1, limit = 10): Promise<PaginationResult<TopicProgress>> {
    return await this.topicProgressRepository.findAll(page, limit);
  }

  // Cambié id: number a topicId: string
  async findOne(topicId: string): Promise<TopicProgress> {
    const topic = await this.topicProgressRepository.findOne(topicId);
    if (!topic) {
      throw new NotFoundException(`TopicProgress con topic_id ${topicId} no encontrado`);
    }
    return topic;
  }

  async create(dto: CreateTopicProgressDto): Promise<TopicProgress> {
    const newTopic = new TopicProgress({
      topic_id: dto.topic_id,
      topic_slug: dto.topic_slug,
      completed: dto.completed ?? false,
      unlocked: dto.unlocked ?? false,
      completedAt: dto.completedAt ?? null,
    });
    return await this.topicProgressRepository.create(newTopic);
  }

  // Cambié id: number a topicId: string
  async update(topicId: string, dto: UpdateTopicProgressDto): Promise<TopicProgress> {
    const existing = await this.findOne(topicId);
    const updated = Object.assign(existing, dto);
    return await this.topicProgressRepository.update(topicId, updated);
  }

  // Cambié id: number a topicId: string
  async delete(topicId: string): Promise<TopicProgress> {
    await this.findOne(topicId); // Verifica existencia
    return await this.topicProgressRepository.delete(topicId);
  }
}
