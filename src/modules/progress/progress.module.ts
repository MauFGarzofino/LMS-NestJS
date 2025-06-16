import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Progress } from './domain/entities/progress.entity';
import { ProgressSchema } from './infrastructure/schemas/progress.schema';
import { EnrollStudentUseCase } from './application/use-cases/progress/enrollment-student.use-case';
import { ProgressController } from './presentation/controllers/progress.controller';
import { PROGRESS_REPOSITORY } from './domain/interfaces/progress-service.interface';
import { MongoProgressRepository } from './infrastructure/repositories/mongo-progress-repository';
import { CoursesModule } from '../courses/courses.module';
import { GetAllStudentsInCourseProgressUseCase } from './application/use-cases/progress/get-course-progress-list.use-case';
import { GetStudentProgressInCourseUseCase } from './application/use-cases/progress/get-student-progress.use-case';
import { MarkUnitAsCompletedUseCase } from './application/use-cases/unit/mark-unit-as-completed.use-case';
import { MongoProgressService } from './infrastructure/repositories/mongo-progress-service';
import { MongoUnitProgressRepository } from './infrastructure/repositories/mongo-unit-progress-repository';
import { CompleteTopicUseCase } from './application/use-cases/topic/mark-topic-as-completed.use-case';
import { MongoTopicProgressRepository } from './infrastructure/repositories/mongo-topic-progress-repository';
import { GetStudentEnrolledCoursesUseCase } from './application/use-cases/progress/get-enrolled-course.use-case';
import { forwardRef } from '@nestjs/common';
import { AutomaticCompletionStrategy } from './application/strategies/automatic-completion-strategy';
import { CompletionStrategyFactory } from './application/strategies/completion-strategy-factory';
import { QuizCompletionStrategy } from './application/strategies/quiz-completion-strategy';
import { DownloadCompletionStrategy } from './application/strategies/download-completion-strategy';
import { unlockTopicUseCase } from './application/use-cases/progress/unlock-subtopic.use-case';

@Module({
	imports: [
		MongooseModule.forFeature([{ name: Progress.name, schema: ProgressSchema }]),
		forwardRef(() => CoursesModule),
	],
	controllers: [ProgressController],
	providers: [
		EnrollStudentUseCase,
		GetAllStudentsInCourseProgressUseCase,
		GetStudentProgressInCourseUseCase,
		GetStudentEnrolledCoursesUseCase,
		unlockTopicUseCase,
		// unit
		MarkUnitAsCompletedUseCase,
		// topic
		CompleteTopicUseCase,
		AutomaticCompletionStrategy,
		QuizCompletionStrategy,
		CompletionStrategyFactory,
		DownloadCompletionStrategy,
		{
			provide: PROGRESS_REPOSITORY,
			useClass: MongoProgressService,
		},
		MongoProgressRepository,
		MongoUnitProgressRepository,
		MongoTopicProgressRepository,
	],
	exports: [PROGRESS_REPOSITORY, MongooseModule],
})
export class ProgressModule {}
