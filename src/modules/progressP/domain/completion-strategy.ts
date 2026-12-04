// src/module/progress/domain/completion-strategy.ts

import { Subtopic } from 'src/modules/subtopic/domain/subtopic.entity'; // Ajusta la ruta si difiere
import { Progress } from './progress.entity';

/**
 * Estrategia de completado de subtópicos.
 * Permite tener reglas diferentes para videos, descargas, quizzes, etc.
 */
export interface CompletionStrategy {
  validateAndComplete(params: {
    userId: string;
    courseId: string;
    unitId: string;
    topicId: string;
    subtopic: Subtopic;
    /** Información extra (por ejemplo puntuación de un quiz) */
    payload?: any;
  }): Promise<Progress>;
}
