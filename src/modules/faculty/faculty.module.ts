import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FacultyRepository } from './infrastructure/repository/faculty-repository';
import { Faculty } from './domain/faculty.entity';
import { FacultyController } from './presentation/faculty.controller';
import { FACULTY_REPOSITORY } from './domain/faculty-repository';
import { CreateFacultyUseCase } from './application/create-faculty.use-case';
import { UpdateFacultyUseCase } from './application/update-faculty.use-case';
import { FindAllFacultiesUseCase } from './application/find-all-faculty.use-case';
import { FindFacultyByIdUseCase } from './application/find-faculty-by-id.use-case';
import { SoftDeleteFacultyUseCase } from './application/soft-delete-faculty.use-case';

@Module({
    imports: [
        TypeOrmModule.forFeature([Faculty]),
        UsersModule,
    ],
    controllers: [FacultyController],
    providers: [
        {
            provide: FACULTY_REPOSITORY,
            useClass: FacultyRepository,
        },
        CreateFacultyUseCase,
        UpdateFacultyUseCase,
        FindAllFacultiesUseCase,
        FindFacultyByIdUseCase,
        SoftDeleteFacultyUseCase,
    ],
    exports: [FACULTY_REPOSITORY],
})
export class FacultyModule {}
