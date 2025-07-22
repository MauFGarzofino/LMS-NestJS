import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SubtopicProgressController } from './presentation/controllers/subtopic-progress.controller';
import { SubtopicProgressService } from './application/subtopic-progress.services';
import { SubtopicProgress } from './domain/subtopic-progress.entity';
import { SubtopicProgressRepository } from './infrastructure/repositories/subtopic-progress-repository';

// Importa el token
import { SUBTOPIC_PROGRESS_REPOSITORY } from './domain/subtopic-progress-repository';

@Module({
  imports: [TypeOrmModule.forFeature([SubtopicProgress])],
  controllers: [SubtopicProgressController],
  providers: [
    SubtopicProgressService,
    {
      provide: SUBTOPIC_PROGRESS_REPOSITORY, // Usa el token aquí
      useClass: SubtopicProgressRepository,
    },
  ],
  exports: [SubtopicProgressService],
})
export class SubtopicProgressModule {}
