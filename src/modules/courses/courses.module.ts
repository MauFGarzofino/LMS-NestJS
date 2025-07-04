import { Module } from '@nestjs/common';
import { Course } from './domain/entities/course.entity';
import { CourseSchema } from './infrastructure/schemas/course.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { CreateCourseUseCase } from './application/use-cases/course/create-course.use-case';
import { CourseController } from './presentation/controllers/course.controller';
import { FindAllCoursesUseCase } from './application/use-cases/course/find-all-courses.use-case';
import { FindCoursesByProgramUseCase } from './application/use-cases/course/find-courses-by-program.use-case';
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
import { UnitController } from './presentation/controllers/unit.controller';
import { TopicController } from './presentation/controllers/topic.controller';
import { StorageModule } from '../storage/storage.module';
import { AssignTeacherToCourseUseCase } from './application/use-cases/course/assign-teacher-to-course.use-case';
import { UnassignTeacherFromCourseUseCase } from './application/use-cases/course/unassing-teacher-from-course.use-case';
import { GetCoursesGroupedByAcademicLevelUseCase } from './application/use-cases/course/get-courses-grouped-by-academic-level.use-case';
import { CourseSeeder } from 'src/seeders/course.seeder';
import { FindCourseBySlugUseCase } from './application/use-cases/course/find-course-by-slug.use-case';
import { GetTopicsUseCase } from './application/use-cases/topic/get-topics.use-case';
import { GetUnitsUseCase } from './application/use-cases/unit/get-units.use-case';
import { MongoSubtopicRepository } from './infrastructure/repositories/mongo-subtopic-repository';
import { AddSubtopicUseCase } from './application/use-cases/subtopic/add-subtopic.use-case';
import { SubtopicController } from './presentation/controllers/subtopic.controller';
import { UpdateSubtopicUseCase } from './application/use-cases/subtopic/update-subtopic.use-case';
import { RemoveSubtopicUseCase } from './application/use-cases/subtopic/remote-subtopic.use-case';
import { GetSubtopicsUseCase } from './application/use-cases/subtopic/get-subtopic.use-case';
import { UsersModule } from '../users/users.module';
import { GetResourcesByCourseUseCase } from './application/use-cases/course/get-resources-by-course.use-case';
import { ProgramModule } from '../program/program.module';

@Module({
	imports: [
		UsersModule,
		ProgramModule,
		forwardRef(() => ProgressModule),
		MongooseModule.forFeature([
			{ name: Course.name, schema: CourseSchema },
			{ name: EnrollmentCode.name, schema: EnrollmentCodeSchema },
		]),
		forwardRef(() => StorageModule),
	],
	controllers: [
		// ProgramController,
		CourseController,
		UnitController,
		TopicController,
		SubtopicController,
	],
	providers: [
		// Cursos:
		FindAllCoursesUseCase,
		FindCourseBySlugUseCase,
		CreateCourseUseCase,
		SoftDeleteCourseUseCase,
		FindCoursesByProgramUseCase,
		UpdateCourseUseCase,
		GetFilteredPublicCourseUseCase,
		AssignTeacherToCourseUseCase,
		UnassignTeacherFromCourseUseCase,
		GetCoursesGroupedByAcademicLevelUseCase,
		GetResourcesByCourseUseCase,
		// Unidades:
		AddUnitUseCase,
		UpdateUnitUseCase,
		RemoveUnitUseCase,
		GetUnitsUseCase,
		// Topicos:
		AddTopicUseCase,
		UpdateTopicUseCase,
		RemoveTopicUseCase,
		GetTopicsUseCase,
		// Subtopicos:
		AddSubtopicUseCase,
		UpdateSubtopicUseCase,
		RemoveSubtopicUseCase,
		GetSubtopicsUseCase,
		{
			// Servicio fachada
			provide: COURSES_REPOSITORY,
			useClass: MongoCourseService,
		},
		MongoCourseRepository,
		MongoUnitRepository,
		MongoTopicRepository,
		MongoSubtopicRepository,
		// MongoQuizRepository,
		EnrollmentCodeGenerator,
		//seeders
		CourseSeeder,
	],
	exports: [COURSES_REPOSITORY, MongooseModule, CourseSeeder],
})
export class CoursesModule {}
