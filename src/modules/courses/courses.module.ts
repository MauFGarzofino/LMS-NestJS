import { Module } from "@nestjs/common";
import { Course } from "./domain/entities/course.entity";
import { Topic } from "./domain/entities/topic.entity";
import { Unit } from "./domain/entities/unit.entity";
import { CourseSchema } from "./infrastructure/schemas/course.schema";
import { MongooseModule } from "@nestjs/mongoose";
import { UnitSchema } from "./infrastructure/schemas/unit.schema";
import { TopicSchema } from "./infrastructure/schemas/topic.schema";
import { MajorController } from "./presentation/controllers/major.controller";
import { MAJORS_REPOSITORY } from "./domain/interfaces/major-repository";
import { Major } from "./domain/entities/major.entity";
import { MongoMajorRepository } from "./infrastructure/repositories/mongo-major-repository";
import { MajorSchema } from "./infrastructure/schemas/major.schema";
import { CreateMajorUseCase } from "./application/use-cases/major/create-major.use-case";
import { ExistsByCodeUseCase } from "./application/use-cases/major/exists-by-code.use-case";
import { FindMajorByIdUseCase } from "./application/use-cases/major/find-major-by-id.use-case";
import { FindAllMajorsUseCase } from "./application/use-cases/major/find-all-majors.use-case";
import { SoftDeleteMajorUseCase } from "./application/use-cases/major/soft-delete-major.use-case";
import { UpdateMajorUseCase } from "./application/use-cases/major/update-major.use-case";

@Module({
    imports: [MongooseModule.forFeature([
        {
            name: Major.name,
            schema: MajorSchema
        },
        {
            name: Course.name,
            schema: CourseSchema
        },
        {
            name: Unit.name,
            schema: UnitSchema
        },
        {
            name: Topic.name,
            schema: TopicSchema
        }
    ])],
    controllers: [MajorController],
    providers: [
        CreateMajorUseCase,
        UpdateMajorUseCase,
        FindAllMajorsUseCase,
        FindMajorByIdUseCase,
        SoftDeleteMajorUseCase,
        ExistsByCodeUseCase,
        {
            provide: MAJORS_REPOSITORY,
            useClass: MongoMajorRepository,
        },
    ],
})
export class CoursesModule { }