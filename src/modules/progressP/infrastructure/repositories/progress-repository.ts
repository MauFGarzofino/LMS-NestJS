// src/module/progress/infrastructure/repositories/progress-repository.ts

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';

import { Progress } from '../../domain/progress.entity';
import {
  ProgressRepository,
  PROGRESS_REPOSITORY,
} from '../../domain/progress-repository';

import { SidebarCourseDto } from '../../presentation/dtos/side-bar-courses.dto';

@Injectable()
export class ProgressRepositoryImpl implements ProgressRepository {
  constructor(
    @InjectRepository(Progress)
    private readonly repository: Repository<Progress>,
  ) {}

  async createProgress({
    userId,
    courseId,
    programId,
  }: {
    userId: string;
    courseId: string;
    programId: string;
  }): Promise<Progress> {
    const progress = this.repository.create({
      userId,
      courseId,
      programId,
      courseSlug: '', // Puedes completarlo si lo tienes
      enrollmentDate: new Date(),
      overallProgress: 0,
      state: 'En progreso',
      accessState: 'Activo',
    });
    return await this.repository.save(progress);
  }

  async update(progress: Progress): Promise<void> {
    await this.repository.save(progress);
  }

  async getProgressByUserAndCourse(userId: string, courseId: string): Promise<Progress | null> {
    return await this.repository.findOne({
      where: { userId, courseId },
      relations: ['unitsProgress'],
    });
  }

  async getAllProgressesByUser(userId: string): Promise<Progress[]> {
    return await this.repository.find({
      where: { userId },
      relations: ['unitsProgress'],
    });
  }

  async markSubtopicAsCompleted(
    userId: string,
    courseId: string,
    unitId: string,
    topicId: string,
    subtopicId: string,
  ): Promise<Progress> {
    // 👇 Lógica de completado se delegará en estrategias
    // Este método solo es una puerta de entrada, normalmente se usa CompletionStrategy
    throw new Error('Not implemented: use CompletionStrategy');
  }

  async existsByUserAndCourse(userId: string, courseId: string): Promise<boolean> {
    const count = await this.repository.count({ where: { userId, courseId } });
    return count > 0;
  }

  async getProgressByUserAndCourseIds(
    userId: string,
    courseIds: string[],
  ): Promise<Record<string, number>> {
    const progresses = await this.repository.find({
      where: {
        userId,
        courseId: In(courseIds),
      },
    });

    const result: Record<string, number> = {};
    progresses.forEach((p) => {
      result[p.courseId] = Number(p.overallProgress);
    });

    return result;
  }

  async findSidebarProgressByProgramAcronym(
    userId: string,
    programAcronym: string,
  ): Promise<SidebarCourseDto[]> {
    // ⚠️ Este método requerirá JOIN con cursos y programas — esto es solo un placeholder
    return [];
  }
}
