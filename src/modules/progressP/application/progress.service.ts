// src/module/progress/application/progress.service.ts

import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import {
  ProgressRepository,
  PROGRESS_REPOSITORY,
} from '../domain/progress-repository';
import { Progress } from '../domain/progress.entity';

@Injectable()
export class ProgressService {
  constructor(
    @Inject(PROGRESS_REPOSITORY)
    private readonly progressRepo: ProgressRepository,
  ) {}

  /* ------------------------------------------------------------------
   * INSCRIPCIÓN (crea un Progress vacío para el usuario + curso)
   * ------------------------------------------------------------------ */
  async enrollInCourse(params: {
    userId: string;
    courseId: string;
    programId: string;
  }): Promise<Progress> {
    // Evita inscripciones duplicadas
    const exists = await this.progressRepo.existsByUserAndCourse(
      params.userId,
      params.courseId,
    );
    if (exists) {
      throw new Error('El estudiante ya está inscrito en este curso.');
    }
    return this.progressRepo.createProgress(params);
  }

  /* ------------------------------------------------------------------
   * CONSULTAS
   * ------------------------------------------------------------------ */
  async getProgressByUserAndCourse(
    userId: string,
    courseId: string,
  ): Promise<Progress> {
    const progress = await this.progressRepo.getProgressByUserAndCourse(
      userId,
      courseId,
    );
    if (!progress) {
      throw new NotFoundException('Progreso no encontrado.');
    }
    return progress;
  }

  async getAllProgressesByUser(userId: string): Promise<Progress[]> {
    return this.progressRepo.getAllProgressesByUser(userId);
  }

  /* Devuelve diccionario { courseId: porcentaje } útil para dashboards */
  async getProgressPercentageMap(
    userId: string,
    courseIds: string[],
  ): Promise<Record<string, number>> {
    return this.progressRepo.getProgressByUserAndCourseIds(userId, courseIds);
  }

  /* ------------------------------------------------------------------
   * METADATA / ESTADÍSTICAS
   * ------------------------------------------------------------------ */
  async refreshOverallProgress(progress: Progress): Promise<void> {
    // Aquí podrías calcular el % global en base a unitsProgress
    // Por ahora lo dejamos como placeholder:
    progress.overallProgress = 0; // TODO: lógica real
    await this.progressRepo.update(progress);
  }

  /* ------------------------------------------------------------------
   * ELIMINAR PROGRESO (poco común, pero útil para pruebas o baja)
   * ------------------------------------------------------------------ */
  async deleteProgress(progress: Progress): Promise<void> {
    // Aún no hay método delete en el repo; lo podrías añadir si lo necesitas.
    // this.progressRepo.delete(progress.id);
  }
}
