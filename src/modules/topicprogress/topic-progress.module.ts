import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TopicProgress } from './domain/topic-progress.entity';
import {
  TopicProgressRepository as ITopicProgressRepository,
  TOPIC_PROGRESS_REPOSITORY,
} from './domain/topic-progress.repository';
import { TopicProgressRepository } from './infrastructure/repositories/topic-progress.repository';

import { TopicProgressService } from './application/topic-progress.service';
import { TopicProgressController } from './presentation/controllers/topic-progress.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TopicProgress])],
  controllers: [TopicProgressController],
  providers: [
    TopicProgressService,
    {
      provide: TOPIC_PROGRESS_REPOSITORY,  // Usa el token aquí
      useClass: TopicProgressRepository,
    },
  ],
  exports: [TopicProgressService],
})
export class TopicProgressModule {}
