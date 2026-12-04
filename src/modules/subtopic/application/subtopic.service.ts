import { Inject, Injectable } from '@nestjs/common';
import { Subtopic } from '../domain/subtopic.entity';
import {
  SUBTOPICS_REPOSITORY,
  SubtopicRepository,
} from '../domain/subtopic-repository';

// NOTA: Estos DTOs los crearemos en la siguiente capa (Presentación).
// Por ahora, solo los referenciamos.
import { CreateSubtopicDto } from '../presentation/dtos/create-subtopic.dto';
import { UpdateSubtopicDto } from '../presentation/dtos/update-subtopic.dto';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

@Injectable()
export class SubtopicService {
  constructor(
    @Inject(SUBTOPICS_REPOSITORY)
    private readonly subtopicRepo: SubtopicRepository,
  ) {}

  /**
   * Crea un nuevo subtópico.
   * @param dto - Los datos para crear el subtópico.
   */
  async create(dto: CreateSubtopicDto): Promise<Subtopic> {
    // Creamos una instancia de la entidad a partir del DTO.
    const subtopic = new Subtopic(dto);
    return await this.subtopicRepo.create(subtopic);
  }

  /**
   * Busca todos los subtópicos con paginación.
   */
  async findAll(page = 1, limit = 10): Promise<PaginationResult<Subtopic>> {
    return this.subtopicRepo.findAll(page, limit);
  }

  /**
   * Busca todos los subtópicos de un tópico específico.
   */
  async findByTopicId(
    topicId: string,
    page = 1,
    limit = 10,
  ): Promise<PaginationResult<Subtopic>> {
    return this.subtopicRepo.findByTopicId(topicId, page, limit);
  }

  /**
   * Busca un único subtópico por su ID.
   */
  async findOne(id: string): Promise<Subtopic> {
    return this.subtopicRepo.findOne(id);
  }

  /**
   * Actualiza un subtópico existente.
   */
  async update(id: string, dto: UpdateSubtopicDto): Promise<Subtopic> {
    // El repositorio se encargará de aplicar los datos parciales del DTO.
    return this.subtopicRepo.update(id, dto);
  }

  /**
   * Elimina un subtópico.
   */
  async delete(id: string): Promise<Subtopic> {
    return this.subtopicRepo.delete(id);
  }
}