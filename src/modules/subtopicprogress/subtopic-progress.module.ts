import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubtopicProgressController } from './presentation/controllers/subtopic-progress.controller';
import { SubtopicProgressService } from './application/subtopic-progress.services';
import { SubtopicProgress } from './domain/subtopic-progress.entity';
import { SubtopicProgressRepositoryImpl } from './infrastructure/repositories/subtopic-progress-repository';
import { SUBTOPIC_PROGRESS_REPOSITORY } from './domain/subtopic-progress-repository';
import { TopicProgressModule } from '../topicprogress/topic-progress.module'; // Asegúrate de que la ruta es correcta

@Module({
  imports: [
    TypeOrmModule.forFeature([SubtopicProgress]),
    forwardRef(() => TopicProgressModule), // Usamos forwardRef aquí
  ],
  controllers: [SubtopicProgressController],
  providers: [
    SubtopicProgressService,
    SubtopicProgressRepositoryImpl,
    {
      provide: SUBTOPIC_PROGRESS_REPOSITORY,
      useExisting: SubtopicProgressRepositoryImpl,
    },
  ],
  exports: [
    SubtopicProgressService, 
    SUBTOPIC_PROGRESS_REPOSITORY,
    TypeOrmModule
  ],
})
export class SubtopicProgressModule {}