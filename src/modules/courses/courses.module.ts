import { Module } from "@nestjs/common";
import { Course } from "./domain/entities/course.entity";
import { CourseSchema } from "./infrastructure/schemas/course.schema";
import { MongooseModule } from "@nestjs/mongoose";
import { Major } from "./domain/entities/major.entity";
import { Faculty } from "./domain/entities/faculty.entity";
import { MajorSchema } from "./infrastructure/schemas/major.schema";
import { FacultySchema } from "./infrastructure/schemas/faculty.schema";
import { Unit } from "./domain/entities/unit.entity";
import { UnitSchema } from "./infrastructure/schemas/unit.schema";
import { Topic } from "./domain/entities/topic.entity";
import { TopicSchema } from "./infrastructure/schemas/topic.schema";
import { FacultyService } from "./application/services/faculty.service";
import { FACULTIES_REPOSITORY } from "./domain/interfaces/faculty-repository";
import { MongoFacultiesRepository } from "./infrastructure/repositories/mongo-faculties-repository";
import { FacultyController } from "./presentation/controllers/faculty.controller";
import { MajorController } from "./presentation/controllers/major.controller";
import { MajorService } from "./application/services/major.service";
import { MAJORS_REPOSITORY } from "./domain/interfaces/major-repository";
import { MongoMajorsRepository } from "./infrastructure/repositories/mongo-majors-repository";

@Module({
    imports: [MongooseModule.forFeature([
        {
            name: Faculty.name,
            schema: FacultySchema
        },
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
    controllers: [FacultyController, MajorController],
    providers: [FacultyService, MajorService,
        {
            provide: MAJORS_REPOSITORY,
            useClass: MongoMajorsRepository,
        },
        {
            provide: FACULTIES_REPOSITORY,
            useClass: MongoFacultiesRepository,
        },],
})
export class CoursesModule { }