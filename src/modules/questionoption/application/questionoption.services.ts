import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QuestionOption } from '../domain/question-option.entity';
import { CreateQuestionOptionDto } from '../presentation/dtos/create-question-option.dto';

@Injectable()
export class QuestionOptionService {
  constructor(
    @InjectRepository(QuestionOption)
    private readonly repo: Repository<QuestionOption>,
  ) {}

  async create(dto: CreateQuestionOptionDto): Promise<QuestionOption> {
    const option = this.repo.create(dto);
    return this.repo.save(option);
  }

  async findAll(): Promise<QuestionOption[]> {
    return this.repo.find();
  }

  async findOne(id: string): Promise<QuestionOption> {
    const option = await this.repo.findOneBy({ id });
    if (!option) {
      throw new NotFoundException(`QuestionOption con id '${id}' no encontrada`);
    }
    return option;
  }

  async update(id: string, dto: Partial<CreateQuestionOptionDto>): Promise<QuestionOption> {
    const option = await this.findOne(id);
    const updated = Object.assign(option, dto);
    return this.repo.save(updated);
  }

  async delete(id: string): Promise<void> {
    const result = await this.repo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`No se encontró QuestionOption con id '${id}' para eliminar`);
    }
  }
}
