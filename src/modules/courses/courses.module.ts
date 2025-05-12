import { Module } from '@nestjs/common';
import { Course } from './domain/entities/course.entity';
import { CourseSchema } from './infrastructure/schemas/course.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { MajorController } from './presentation/controllers/major.controller';
import { MAJORS_REPOSITORY } from './domain/interfaces/major-repository';
import { Major } from './domain/entities/major.entity';
import { MongoMajorRepository } from './infrastructure/repositories/mongo-major-repository';
import { MajorSchema } from './infrastructure/schemas/major.schema';
import { CreateMajorUseCase } from './application/use-cases/major/create-major.use-case';
import { ExistsByCodeUseCase } from './application/use-cases/major/exists-by-code.use-case';
import { FindMajorByIdUseCase } from './application/use-cases/major/find-major-by-id.use-case';
import { FindAllMajorsUseCase } from './application/use-cases/major/find-all-majors.use-case';
import { SoftDeleteMajorUseCase } from './application/use-cases/major/soft-delete-major.use-case';
import { UpdateMajorUseCase } from './application/use-cases/major/update-major.use-case';
import { CreateCourseUseCase } from './application/use-cases/course/create-course.use-case';
import { CourseController } from './presentation/controllers/course.controller';
import { FindAllCoursesUseCase } from './application/use-cases/course/find-all-courses.use-case';
import { FindCourseByIdUseCase } from './application/use-cases/course/find-course-by-id.use-case';
import { FindCoursesByMajorUseCase } from './application/use-cases/course/find-courses-by-major.use-case';
import { SoftDeleteCourseUseCase } from './application/use-cases/course/soft-delete-course.use-case';
import { UpdateCourseUseCase } from './application/use-cases/course/update-course.use-case';
import { AddUnitUseCase } from './application/use-cases/unit/add-unit.use-case';
import { UpdateUnitUseCase } from './application/use-cases/unit/update-unit.use-case';
import { RemoveUnitUseCase } from './application/use-cases/unit/remove-unit.use-case';
import { AddTopicUseCase } from './application/use-cases/topic/add-topic.use-case';
import { UpdateTopicUseCase } from './application/use-cases/topic/update-topic.use-case';
import { RemoveTopicUseCase } from './application/use-cases/topic/remove-topic.use-case';
import { EnrollmentCode } from './domain/entities/enrollment-code.entity';
import { EnrollmentCodeSchema } from './infrastructure/schemas/enrollment-code.schema';
import { EnrollmentCodeGenerator } from './application/enrollment-code-generator.service';
import { GetFilteredPublicCourseUseCase } from './application/use-cases/course/get-filtered-public-course.use-case';
import { MongoCourseService } from './infrastructure/repositories/mongo-course-service';
import { COURSES_REPOSITORY } from './domain/interfaces/course-service.interface';
import { MongoCourseRepository } from './infrastructure/repositories/mongo-course-repository';
import { MongoTopicRepository } from './infrastructure/repositories/mongo-topic-repository';
import { MongoUnitRepository } from './infrastructure/repositories/mongo-unit-repository';
import { ProgressModule } from '../progress/progress.module';
import { forwardRef } from '@nestjs/common';
import { GetEnrolledMajorsUseCase } from './application/use-cases/major/get-enrolled-majors.use-case';
import { UnitController } from './presentation/controllers/unit.controller';
import { TopicController } from './presentation/controllers/topic.controller';
import { AddQuizUseCase } from './application/use-cases/quiz/add-quiz.use-case';
import { FindQuizByIdUseCase } from './application/use-cases/quiz/find-quiz-by-id.use-case';
import { QuizController } from './presentation/controllers/quiz.controller';
import { Quiz } from './domain/entities/quiz.entity';
import { QuizSchema } from './infrastructure/schemas/quiz.schema';
import { MongoQuizRepository } from './infrastructure/repositories/mongo-quiz-repository';
import { FindPublicQuizByIdUseCase } from './application/use-cases/quiz/find-public-quiz-by-id.use-case';
import { UpdateQuizUseCase } from './application/use-cases/quiz/update-quize.use-case';
import { DeleteQuizUseCase } from './application/use-cases/quiz/delete-quiz.use-case';
import { StorageModule } from '../storage/storage.module';

@Module({
	imports: [
		forwardRef(() => ProgressModule),
		MongooseModule.forFeature([
			{ name: Major.name, schema: MajorSchema },
			{ name: Course.name, schema: CourseSchema },
			{ name: EnrollmentCode.name, schema: EnrollmentCodeSchema },
			{ name: Quiz.name, schema: QuizSchema },
		]),
		StorageModule,
	],
	controllers: [MajorController, CourseController, UnitController, TopicController, QuizController],
	providers: [
		// Carreras:
		CreateMajorUseCase,
		UpdateMajorUseCase,
		FindAllMajorsUseCase,
		FindMajorByIdUseCase,
		SoftDeleteMajorUseCase,
		ExistsByCodeUseCase,
		GetEnrolledMajorsUseCase,
		// Cursos:
		FindAllCoursesUseCase,
		FindCourseByIdUseCase,
		CreateCourseUseCase,
		SoftDeleteCourseUseCase,
		FindCoursesByMajorUseCase,
		UpdateCourseUseCase,
		GetFilteredPublicCourseUseCase,
		// Unidades:
		AddUnitUseCase,
		UpdateUnitUseCase,
		RemoveUnitUseCase,
		// Topicos:
		AddTopicUseCase,
		UpdateTopicUseCase,
		RemoveTopicUseCase,
		// Quiz:
		AddQuizUseCase,
		FindQuizByIdUseCase,
		FindPublicQuizByIdUseCase,
		UpdateQuizUseCase,
		DeleteQuizUseCase,
		{
			provide: MAJORS_REPOSITORY,
			useClass: MongoMajorRepository,
		},
		{
			// Servicio fachada
			provide: COURSES_REPOSITORY,
			useClass: MongoCourseService,
		},
		MongoCourseRepository,
		MongoUnitRepository,
		MongoTopicRepository,
		MongoQuizRepository,
		EnrollmentCodeGenerator,
	],
	exports: [COURSES_REPOSITORY, MongooseModule],
})
export class CoursesModule {}
