import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Subtopic } from './domain/subtopic.entity';
import { SubtopicService } from './application/subtopic.service';
import { SubtopicController } from './presentation/controllers/subtopic.controller';
import { SubtopicRepository } from './infrastructure/repositories/subtopic.repository';
import { SUBTOPICS_REPOSITORY } from './domain/subtopic-repository';

@Module({
  imports: [TypeOrmModule.forFeature([Subtopic])],
  controllers: [SubtopicController],
  providers: [
    SubtopicService,
    {
      provide: SUBTOPICS_REPOSITORY,
      useClass: SubtopicRepository,
    },
  ],
  exports: [SubtopicService, SUBTOPICS_REPOSITORY],
})
export class SubtopicModule {}