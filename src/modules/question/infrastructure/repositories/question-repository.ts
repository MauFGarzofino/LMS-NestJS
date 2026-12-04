import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Question } from '../../domain/question.entity';
import {
  QuestionRepository as IQuestionRepository,
  QUESTIONS_REPOSITORY,
} from '../../domain/question-repository';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { filterDefinedFields } from 'src/utils/filter-defined-fileds';

@Injectable()
export class QuestionRepository implements IQuestionRepository {
  constructor(
    @InjectRepository(Question)
    private readonly repository: Repository<Question>,
  ) {}

  async findAll(page = 1, limit = 10): Promise<PaginationResult<Question>> {
    const skip = (page - 1) * limit;

    const [results, totalCount] = await this.repository.findAndCount({
      skip,
      take: limit,
      relations: ['options'],
    });

    return { results, totalCount };
  }

  async findOne(id: string): Promise<Question> {
    const question = await this.repository.findOne({
      where: { id },
      relations: ['options'],
    });

    if (!question) {
      throw new NotFoundException('Question not found');
    }

    return question;
  }

  async create(question: Partial<Question>): Promise<Question> {
    const newQuestion = this.repository.create(question);
    return await this.repository.save(newQuestion);
  }

  async update(id: string, partial: Partial<Question>): Promise<Question> {
    await this.repository.update(id, filterDefinedFields(partial));
    return this.findOne(id);
  }

  async delete(id: string): Promise<Question> {
    const question = await this.findOne(id);
    await this.repository.remove(question);
    return question;
  }
}
