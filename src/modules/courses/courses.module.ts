import { Module } from '@nestjs/common';
import { Course } from './domain/entities/course.entity';
import { CourseSchema } from './infrastructure/schemas/course.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { ProgramController } from './presentation/controllers/program.controller';
import { PROGRAMS_REPOSITORY } from './domain/interfaces/program-repository';
import { Program } from './domain/entities/program.entity';
import { MongoProgramRepository } from './infrastructure/repositories/mongo-program-repository';
import { ProgramSchema } from './infrastructure/schemas/program.schema';
import { CreateProgramUseCase } from './application/use-cases/program/create-program.use-case';
import { FindProgramByCodeUseCase } from './application/use-cases/program/find-program-by-code.use-case';
import { FindAllProgramsUseCase } from './application/use-cases/program/find-all-programs.use-case';
import { SoftDeleteProgramUseCase } from './application/use-cases/program/soft-delete-program.use-case';
import { UpdateProgramUseCase } from './application/use-cases/program/update-program.use-case';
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
import { GetEnrolledProgramsUseCase } from './application/use-cases/program/get-enrolled-programs.use-case';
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
import { Faculty } from './domain/entities/faculty.entity';
import { FacultySchema } from './infrastructure/schemas/faculty.schema';
import { FACULTY_REPOSITORY } from './domain/interfaces/faculty-repository';
import { CreateFacultyUseCase } from './application/use-cases/faculty/create-faculty.use-case';
import { UpdateFacultyUseCase } from './application/use-cases/faculty/update-faculty.use-case';
import { FindAllFacultiesUseCase } from './application/use-cases/faculty/find-all-faculty.use-case';
import { FindFacultyByIdUseCase } from './application/use-cases/faculty/find-faculty-by-id.use-case';
import { SoftDeleteFacultyUseCase } from './application/use-cases/faculty/soft-delete-faculty.use-case';
import { FacultyController } from './presentation/controllers/faculty.controller';
import { MongoFacultyRepository } from './infrastructure/repositories/mongo-faculty-repository';
import { GetProgramOptionsUseCase } from './application/use-cases/program/get-program-options.use-case';
import { AssignTeacherToCourseUseCase } from './application/use-cases/course/assign-teacher-to-course.use-case';
import { UnassignTeacherFromCourseUseCase } from './application/use-cases/course/unassing-teacher-from-course.use-case';
import { GetCoursesGroupedByAcademicLevelUseCase } from './application/use-cases/course/get-courses-grouped-by-academic-level.use-case';
import { FacultySeeder } from 'src/seeders/faculty.seeder';
import { ProgramSeeder } from 'src/seeders/program.seeder';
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

@Module({
	imports: [
		forwardRef(() => ProgressModule),
		MongooseModule.forFeature([
			{ name: Faculty.name, schema: FacultySchema },
			{ name: Program.name, schema: ProgramSchema },
			{ name: Course.name, schema: CourseSchema },
			{ name: EnrollmentCode.name, schema: EnrollmentCodeSchema },
			{ name: Quiz.name, schema: QuizSchema },
		]),
		forwardRef(() => StorageModule),
	],
	controllers: [
		FacultyController,
		ProgramController,
		CourseController,
		UnitController,
		TopicController,
		SubtopicController,
		QuizController,
	],
	providers: [
		//Facultades:
		CreateFacultyUseCase,
		UpdateFacultyUseCase,
		FindAllFacultiesUseCase,
		FindFacultyByIdUseCase,
		SoftDeleteFacultyUseCase,
		// Programas:
		CreateProgramUseCase,
		UpdateProgramUseCase,
		FindAllProgramsUseCase,
		FindProgramByCodeUseCase,
		SoftDeleteProgramUseCase,
		GetEnrolledProgramsUseCase,
		GetProgramOptionsUseCase,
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
		// Quiz:
		AddQuizUseCase,
		FindQuizByIdUseCase,
		FindPublicQuizByIdUseCase,
		UpdateQuizUseCase,
		DeleteQuizUseCase,
		{
			provide: PROGRAMS_REPOSITORY,
			useClass: MongoProgramRepository,
		},
		{
			// Servicio fachada
			provide: COURSES_REPOSITORY,
			useClass: MongoCourseService,
		},
		{
			provide: FACULTY_REPOSITORY,
			useClass: MongoFacultyRepository,
		},
		MongoCourseRepository,
		MongoUnitRepository,
		MongoTopicRepository,
		MongoSubtopicRepository,
		MongoQuizRepository,
		EnrollmentCodeGenerator,
		//seeders
		FacultySeeder,
		ProgramSeeder,
		CourseSeeder,
	],
	exports: [COURSES_REPOSITORY, PROGRAMS_REPOSITORY, MongooseModule, FacultySeeder, ProgramSeeder, CourseSeeder],
})
export class CoursesModule {}
