import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Topic } from './domain/topic.entity';
import { TopicService } from './application/topic.service';
import { TopicController } from './presentation/controllers/topic.controller';
import { TopicRepository } from './infrastructure/repositories/topic.repository';
import { TOPICS_REPOSITORY } from './domain/topic-repository';

@Module({
  imports: [TypeOrmModule.forFeature([Topic])],
  controllers: [TopicController],
  providers: [
    TopicService,
    {
      provide: TOPICS_REPOSITORY,
      useClass: TopicRepository,
    },
  ],
  exports: [TopicService, TOPICS_REPOSITORY],
})
export class TopicModule {}