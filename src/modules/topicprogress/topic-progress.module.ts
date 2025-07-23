import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TopicProgress } from './domain/topic-progress.entity';
import { TOPIC_PROGRESS_REPOSITORY } from './domain/topic-progress.repository';
import { TopicProgressRepositoryImpl } from './infrastructure/repositories/topic-progress.repository';
import { TopicProgressService } from './application/topic-progress.service';
import { TopicProgressController } from './presentation/controllers/topic-progress.controller';
import { SubtopicProgressModule } from '../subtopicprogress/subtopic-progress.module'; // Asegúrate de que la ruta es correcta

@Module({
  imports: [
    TypeOrmModule.forFeature([TopicProgress]),
    forwardRef(() => SubtopicProgressModule), // Usamos forwardRef aquí
  ],
  controllers: [TopicProgressController],
  providers: [
    TopicProgressService,
    TopicProgressRepositoryImpl,
    {
      provide: TOPIC_PROGRESS_REPOSITORY,
      useExisting: TopicProgressRepositoryImpl,
    },
  ],
  exports: [
    TopicProgressService,
    TOPIC_PROGRESS_REPOSITORY,
    TypeOrmModule
  ],
})
export class TopicProgressModule {}