import { Injectable } from '@nestjs/common';
import { SubtopicProgressRepository } from '../domain/subtopic-progress-repository';
import { UpdateSubtopicProgressDto } from '../presentation/dtos/update-subtopic-progress.dto';
import { CreateSubtopicProgressDto } from '../presentation/dtos/create-subtopic-progress.dto';
import { SubtopicProgress } from '../domain/subtopic-progress.entity';

@Injectable()
export class SubtopicProgressService {
  constructor(
    private readonly subtopicProgressRepository: SubtopicProgressRepository,
  ) {}

  async getProgress(userId: string, subtopicId: string): Promise<SubtopicProgress> {
    const progress = await this.subtopicProgressRepository.findOne(subtopicId);
    if (!progress) {
      throw new Error('Progreso del subtópico no encontrado');
    }
    return progress;
  }

  async createProgress(
    userId: string,
    dto: CreateSubtopicProgressDto,
  ): Promise<SubtopicProgress> {
    const newProgress = await this.subtopicProgressRepository.create({
      ...dto,
      completed: dto.completed ?? false,
      unlocked: dto.unlocked ?? false,
    });

    return newProgress;
  }

  async updateProgress(
    userId: string,
    subtopicId: string,
    dto: UpdateSubtopicProgressDto,
  ): Promise<SubtopicProgress> {
    return this.subtopicProgressRepository.update(subtopicId, {
      ...dto,
    });
  }

  async completeSubtopic(
    userId: string,
    subtopicId: string,
    payload: any,
  ): Promise<SubtopicProgress> {
    return this.subtopicProgressRepository.update(subtopicId, {
      completed: true,
      completedAt: new Date(),
    });
  }
}
