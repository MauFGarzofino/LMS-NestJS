// src/module/progress/domain/progress-repository.ts

import { Progress } from './progress.entity';
import { SidebarCourseDto } from '../presentation/dtos/side-bar-courses.dto';

export const PROGRESS_REPOSITORY = 'PROGRESS_REPOSITORY';

export interface ProgressRepository {
  /** Crea un registro de progreso cuando el usuario se matricula en un curso */
  createProgress(params: {
    userId: string;
    courseId: string;
    programId: string;
  }): Promise<Progress>;

  /** Guarda cambios en un progreso existente */
  update(progress: Progress): Promise<void>;

  /** Devuelve el progreso de un usuario en un curso concreto, o null si no existe */
  getProgressByUserAndCourse(
    userId: string,
    courseId: string,
  ): Promise<Progress | null>;

  /** Devuelve todos los progresos de un usuario */
  getAllProgressesByUser(userId: string): Promise<Progress[]>;

  /**
   * Marca un subtópico como completado, aplicando la lógica de desbloqueo y
   * actualización de porcentajes en unidad, tópico y global
   */
  markSubtopicAsCompleted(
    userId: string,
    courseId: string,
    unitId: string,
    topicId: string,
    subtopicId: string,
  ): Promise<Progress>;

  /** Comprueba si ya existe un progreso para usuario + curso */
  existsByUserAndCourse(userId: string, courseId: string): Promise<boolean>;

  /**
   * Devuelve un diccionario { courseId: porcentaje } para un listado de cursos
   * (útil al construir dashboards)
   */
  getProgressByUserAndCourseIds(
    userId: string,
    courseIds: string[],
  ): Promise<Record<string, number>>;

  /**
   * Devuelve la estructura jerárquica de cursos/unidades/tópicos para el
   * sidebar, con los porcentajes de avance
   */
  findSidebarProgressByProgramAcronym(
    userId: string,
    programAcronym: string,
  ): Promise<SidebarCourseDto[]>;
}
