/**
 * Define los posibles tipos de Subtópicos.
 * Puedes ajustar estos valores según tus necesidades.
 */
export enum SubtopicType {
  LESSON = 'LESSON',      // Una lección de texto, imágenes, etc.
  VIDEO = 'VIDEO',        // Un video embebido.
  QUIZ = 'QUIZ',          // Un cuestionario con preguntas.
  DOWNLOAD = 'DOWNLOAD'   // Un recurso para descargar.
}

/**
 * Define cómo se marca un subtópico como completado.
 */
export enum SubtopicCompletionType {
  AUTOMATIC = 'AUTOMATIC', // Se completa al visitarlo o terminar el video/quiz.
  MANUAL = 'MANUAL'        // El usuario debe marcarlo como completado.
}