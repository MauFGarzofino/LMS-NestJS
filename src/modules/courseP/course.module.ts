import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Entidades
import { Course } from './domain/course.entity';

// Repositorios
import { CourseRepositoryImpl as CourseRepository } from './infrastructure/repositories/course.repository';

// Casos de uso
import { CreateCourseUseCase } from './application/use-cases/create-course.use-case';
import { UpdateCourseUseCase } from './application/use-cases/update-course.use-case';
import { SoftDeleteCourseUseCase } from './application/use-cases/soft-delete-course.use-case';
import { FindAllCoursesUseCase } from './application/use-cases/find-all-courses.use-case';
import { FindCoursesByProgramUseCase } from './application/use-cases/find-courses-by-program.use-case';
import { GetFilteredPublicCourseUseCase } from './application/use-cases/get-filtered-public-course.use-case';
import { AssignTeacherToCourseUseCase } from './application/use-cases/assign-teacher-to-course.use-case';
import { UnassignTeacherFromCourseUseCase } from './application/use-cases/unassing-teacher-from-course.use-case';
import { GetCoursesGroupedByAcademicLevelUseCase } from './application/use-cases/get-courses-grouped-by-academic-level.use-case';
import { FindCourseBySlugUseCase } from './application/use-cases/find-course-by-slug.use-case';
import { GetResourcesByCourseUseCase } from './application/use-cases/get-resources-by-course.use-case';

// Controlador
import { CourseController } from './presentation/controllers/course.controller';

// Módulos necesarios
import { StorageModule } from '../storage/storage.module';
import { AuthModule } from '../auth/auth.module';
import { ProgressModule } from '../progressP/progress.module'; // ⬅️ Import necesario

@Module({
  imports: [
    TypeOrmModule.forFeature([Course]),
    StorageModule,
    AuthModule,
    forwardRef(() => ProgressModule), // 🔧 Para evitar dependencia circular
  ],
  controllers: [CourseController],
  providers: [
    // Repositorio personalizado
    CourseRepository,

    // Casos de uso
    CreateCourseUseCase,
    UpdateCourseUseCase,
    SoftDeleteCourseUseCase,
    FindAllCoursesUseCase,
    FindCoursesByProgramUseCase,
    GetFilteredPublicCourseUseCase,
    AssignTeacherToCourseUseCase,
    UnassignTeacherFromCourseUseCase,
    GetCoursesGroupedByAcademicLevelUseCase,
    FindCourseBySlugUseCase,
    GetResourcesByCourseUseCase,
  ],
  exports: [
    CreateCourseUseCase,
    UpdateCourseUseCase,
    CourseRepository,
  ],
})
export class CoursePModule {}
