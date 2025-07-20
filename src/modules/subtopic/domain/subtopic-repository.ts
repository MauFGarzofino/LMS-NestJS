import { Subtopic } from './subtopic.entity';//-->Creo que tenemos que agregar en esta parte topico no estoy muy seguro Revosar 

// Asumimos que tienes este tipo definido en tu proyecto
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

/**
 * Token de inyección para el repositorio de Subtopics.
 * Se usará en el módulo para la inyección de dependencias.
 */
export const SUBTOPICS_REPOSITORY = 'SubtopicsRepository';//--

/**
 * Define el contrato con los métodos que el repositorio de Subtopics debe implementar.
 */
export interface SubtopicRepository {
  /**
   * Busca todos los subtópicos con paginación.
   */
  findAll(page: number, limit: number): Promise<PaginationResult<Subtopic>>;

  /**
   * Busca todos los subtópicos de un tópico específico, con paginación.
   * @param topicId - El ID del tópico padre.
   */
  findByTopicId(
    topicId: string,
    page: number,
    limit: number,
  ): Promise<PaginationResult<Subtopic>>;

  /**
   * Busca un único subtópico por su ID.
   * Se espera que la implementación lance un error si no lo encuentra.
   */
  findOne(id: string): Promise<Subtopic>;

  /**
   * Crea un nuevo subtópico.
   * @param subtopic - Datos parciales para crear el subtópico.
   */
  create(subtopic: Partial<Subtopic>): Promise<Subtopic>;

  /**
   * Actualiza un subtópico existente.
   * @param id - El ID del subtópico a actualizar.
   * @param subtopic - Datos parciales para actualizar.
   */
  update(id: string, subtopic: Partial<Subtopic>): Promise<Subtopic>;

  /**
   * Elimina un subtópico y devuelve la entidad eliminada.
   */
  delete(id: string): Promise<Subtopic>;
}