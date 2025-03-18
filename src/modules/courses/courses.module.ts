import { Module } from "@nestjs/common";
import { Course } from "./domain/entities/course.entity";
import { CourseSchema } from "./infrastructure/schemas/course.schema";
import { MongooseModule } from "@nestjs/mongoose";
import { Faculty } from "./domain/entities/faculty.entity";
import { FacultySchema } from "./infrastructure/schemas/faculty.schema";
import { Unit } from "./domain/entities/unit.entity";
import { UnitSchema } from "./infrastructure/schemas/unit.schema";
import { Topic } from "./domain/entities/topic.entity";
import { TopicSchema } from "./infrastructure/schemas/topic.schema";
import { FacultyService } from "./application/services/faculty.service";
import { FACULTIES_REPOSITORY } from "./domain/interfaces/faculty-repository";
import { MongoFacultiesRepository } from "./infrastructure/repositories/mongo-faculties-repository";
import { FacultyController } from "./presentation/controllers/faculty.controller";

@Module({
    imports: [MongooseModule.forFeature([
        {
            name: Faculty.name,
            schema: FacultySchema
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
    controllers: [FacultyController],
    providers: [FacultyService,
        {
            provide: FACULTIES_REPOSITORY,
            useClass: MongoFacultiesRepository,
        },],
})
export class CoursesModule { }