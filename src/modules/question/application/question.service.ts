import { Injectable } from '@nestjs/common';
import { Inject } from '@nestjs/common';
import { Question } from '../domain/question.entity';
import {
  QUESTIONS_REPOSITORY,
  QuestionRepository,
} from '../domain/question-repository';
import { CreateQuestionDto } from '../presentation/dtos/create-question.dto';
import { UpdateQuestionDto } from '../presentation/dtos/update-question.dto';

@Injectable()
export class QuestionService {
  constructor(
    @Inject(QUESTIONS_REPOSITORY)
    private readonly questionRepo: QuestionRepository,
  ) {}

  async create(dto: CreateQuestionDto): Promise<Question> {
    const question = new Question(dto);
    return await this.questionRepo.create(question);
  }

  async findAll(page = 1, limit = 10): Promise<{ results: Question[]; totalCount: number }> {
    return this.questionRepo.findAll(page, limit);
  }

  async findOne(id: string): Promise<Question> {
    return this.questionRepo.findOne(id);
  }

  async update(id: string, dto: UpdateQuestionDto): Promise<Question> {
    return this.questionRepo.update(id, dto);
  }

  async delete(id: string): Promise<Question> {
    return this.questionRepo.delete(id);
  }
}
