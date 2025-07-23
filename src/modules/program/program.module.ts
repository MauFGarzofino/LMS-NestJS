import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Program } from './domain/program.entity';
import { ProgramController } from './presentation/controller/program.controller';
import { CreateProgramUseCase } from './application/create-program.use-case';
import { UpdateProgramUseCase } from './application/update-program.use-case';
import { FindAllProgramsUseCase } from './application/find-all-programs.use-case';
import { FindProgramByCodeUseCase } from './application/find-program-by-code.use-case';
import { SoftDeleteProgramUseCase } from './application/soft-delete-program.use-case';
import { GetEnrolledProgramsUseCase } from './application/get-enrolled-programs.use-case';
import { GetProgramOptionsUseCase } from './application/get-program-options.use-case';
import { PROGRAMS_REPOSITORY } from './domain/program-repository';
import { ProgramRepository } from './infrastructure/repository/program-repository';
import { FacultyModule } from '../faculty/faculty.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Program]),
        FacultyModule,
    ],
    controllers: [ProgramController],
    providers: [
        CreateProgramUseCase,
        UpdateProgramUseCase,
        FindAllProgramsUseCase,
        FindProgramByCodeUseCase,
        SoftDeleteProgramUseCase,
        GetEnrolledProgramsUseCase,
        GetProgramOptionsUseCase,
        {
            provide: PROGRAMS_REPOSITORY,
            useClass: ProgramRepository,
        },
    ],
    exports: [PROGRAMS_REPOSITORY],
})
export class ProgramModule { }