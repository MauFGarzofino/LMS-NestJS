import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QuestionOption } from './domain/question-option.entity';
import { QuestionOptionService } from './application/questionoption.services';
import { QuestionOptionController } from './presentation/controllers/question-option.controller';
import { QUESTION_OPTIONS_REPOSITORY } from './domain/question-option-repository';
import { QuestionOptionRepository } from './infrastructure/repositories/question-option-repository';

@Module({
  imports: [TypeOrmModule.forFeature([QuestionOption])],
  controllers: [QuestionOptionController],
  providers: [
    QuestionOptionService,
    {
      provide: QUESTION_OPTIONS_REPOSITORY,
      useClass: QuestionOptionRepository,
    },
  ],
  exports: [QuestionOptionService, QUESTION_OPTIONS_REPOSITORY],
})
export class QuestionOptionModule {}
