import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Question } from './domain/question.entity';
import { QuestionService } from './application/question.service';
import { QuestionController } from './presentation/controllers/question.controller';
import { QuestionRepository } from './infrastructure/repositories/question-repository';
import { QUESTIONS_REPOSITORY } from './domain/question-repository';

@Module({
  imports: [TypeOrmModule.forFeature([Question])],
  controllers: [QuestionController],
  providers: [
    QuestionService,
    {
      provide: QUESTIONS_REPOSITORY,
      useClass: QuestionRepository,
    },
  ],
  exports: [QuestionService, QUESTIONS_REPOSITORY],
})
export class QuestionModule {}
