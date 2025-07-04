import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Progress } from './domain/entities/progress.entity';
import { ProgressSchema } from './infrastructure/schemas/progress.schema';
import { EnrollStudentUseCase } from './application/use-cases/progress/enrollment-student.use-case';
import { ProgressController } from './presentation/controllers/progress.controller';
import { PROGRESS_REPOSITORY } from './domain/interfaces/progress-repository';
import { MongoProgressRepository } from './infrastructure/repositories/mongo-progress-repository';
import { CoursesModule } from '../courses/courses.module';
import { forwardRef } from '@nestjs/common';
import { AutomaticCompletionStrategy } from './application/strategies/automatic-completion-strategy';
import { CompletionStrategyFactory } from './application/strategies/completion-strategy-factory';
import { QuizCompletionStrategy } from './application/strategies/quiz-completion-strategy';
import { DownloadCompletionStrategy } from './application/strategies/download-completion-strategy';
import { CompleteSubtopicUseCase } from './application/use-cases/subtopic/complete-subtopic.use-case';
import { GetProgressByUserAndCourseUseCase } from './application/use-cases/progress/get-progress-by-user-and-course.use-case';
import { GetAllProgressesByUserUseCase } from './application/use-cases/progress/get-all-progresses-by-user.use-case';
import { FindSidebarCoursesByProgramUseCase } from './application/use-cases/side-bar/find-progress-by-acronym.use-case';
import { ProgramModule } from '../program/program.module';

@Module({
	imports: [
		ProgramModule,
		MongooseModule.forFeature([{ name: Progress.name, schema: ProgressSchema }]),
		forwardRef(() => CoursesModule),
	],
	controllers: [ProgressController],
	providers: [
		EnrollStudentUseCase,
		CompleteSubtopicUseCase,
		GetAllProgressesByUserUseCase,
		GetProgressByUserAndCourseUseCase,
		FindSidebarCoursesByProgramUseCase,
		{
			provide: PROGRESS_REPOSITORY,
			useClass: MongoProgressRepository,
		},
		MongoProgressRepository,
		CompletionStrategyFactory,
		AutomaticCompletionStrategy,
		QuizCompletionStrategy,
		DownloadCompletionStrategy,
	],
	exports: [PROGRESS_REPOSITORY, MongooseModule],
})
export class ProgressModule {}
