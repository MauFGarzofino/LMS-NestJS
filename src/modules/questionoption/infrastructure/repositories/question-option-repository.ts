import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QuestionOption } from '../../domain/question-option.entity';
import {
  QuestionOptionRepository as IQuestionOptionRepository,
  QUESTION_OPTIONS_REPOSITORY,
} from '../../domain/question-option-repository';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { filterDefinedFields } from 'src/utils/filter-defined-fileds';

@Injectable()
export class QuestionOptionRepository implements IQuestionOptionRepository {
  constructor(
    @InjectRepository(QuestionOption)
    private readonly repository: Repository<QuestionOption>,
  ) {}

  async findAll(page = 1, limit = 10): Promise<PaginationResult<QuestionOption>> {
    const skip = (page - 1) * limit;

    const [results, totalCount] = await this.repository.findAndCount({
      skip,
      take: limit,
    });

    return { results, totalCount };
  }

  async findOne(id: string): Promise<QuestionOption> {
    const option = await this.repository.findOne({ where: { id } });
    if (!option) throw new NotFoundException('QuestionOption not found');
    return option;
  }

  async create(option: Partial<QuestionOption>): Promise<QuestionOption> {
    const newOption = this.repository.create(option);
    return this.repository.save(newOption);
  }

  async update(id: string, partial: Partial<QuestionOption>): Promise<QuestionOption> {
    await this.repository.update(id, filterDefinedFields(partial));
    return this.findOne(id);
  }

  async delete(id: string): Promise<QuestionOption> {
    const option = await this.findOne(id);
    await this.repository.remove(option);
    return option;
  }
}
