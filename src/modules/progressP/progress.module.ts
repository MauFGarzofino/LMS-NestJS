import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// ENTIDADES
import { Progress } from './domain/progress.entity';
import { UnitProgress } from '../unitprogress/domain/unit-progress.entity';
import { TopicProgress } from '../topicprogress/domain/topic-progress.entity';
import { SubtopicProgress } from '../subtopicprogress/domain/subtopic-progress.entity';

// INFRAESTRUCTURA
import { ProgressRepositoryImpl } from './infrastructure/repositories/progress-repository';
import { PROGRESS_REPOSITORY } from './domain/progress-repository';

// CONTROLADOR
import { ProgressController } from './presentation/controllers/progress.controller';

// CASOS DE USO
import { EnrollStudentUseCase } from './application/use-cases/progress/enrollment-student.use-case';
import { GetAllProgressesByUserUseCase } from './application/use-cases/progress/get-all-progresses-by-user.use-case';
import { GetProgressByUserAndCourseUseCase } from './application/use-cases/progress/get-progress-by-user-and-course.use-case';
import { FindSidebarCoursesByProgramUseCase } from './application/use-cases/side-bar/find-progress-by-acronym.use-case';
import { CompleteSubtopicUseCase } from './application/use-cases/subtopic/complete-subtopic.use-case';

// ESTRATEGIAS
import { CompletionStrategyFactory } from './application/strategies/completion-strategy-factory';
import { AutomaticCompletionStrategy } from './application/strategies/automatic-completion-strategy';
import { QuizCompletionStrategy } from './application/strategies/quiz-completion-strategy';
import { DownloadCompletionStrategy } from './application/strategies/download-completion-strategy';

// MÓDULOS EXTERNOS
import { CoursePModule } from '../courseP/course.module';
import { SubtopicModule } from '../subtopic/subtopic.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Progress,
      UnitProgress,
      TopicProgress,
      SubtopicProgress,
    ]),
    forwardRef(() => CoursePModule), // 🔧 Import con forwardRef para evitar dependencia circular
    SubtopicModule,
  ],
  controllers: [ProgressController],
  providers: [
    // Repositorio
    {
      provide: PROGRESS_REPOSITORY,
      useClass: ProgressRepositoryImpl,
    },

    // Casos de uso
    EnrollStudentUseCase,
    GetAllProgressesByUserUseCase,
    GetProgressByUserAndCourseUseCase,
    FindSidebarCoursesByProgramUseCase,
    CompleteSubtopicUseCase,

    // Estrategia Factory
    CompletionStrategyFactory,
    AutomaticCompletionStrategy,
    QuizCompletionStrategy,
    DownloadCompletionStrategy,
  ],
  exports: [
    PROGRESS_REPOSITORY,
    GetAllProgressesByUserUseCase,
    GetProgressByUserAndCourseUseCase,
  ],
})
export class ProgressModule {}
