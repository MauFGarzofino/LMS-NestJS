import { Module } from '@nestjs/common';
import { StorageModule } from '../storage/storage.module';
import { CoursesModule } from '../courses/courses.module';
import { CreateTaskUseCase } from './application/use-cases/tasks/create-task.use-case';
import { TaskController } from './presentation/controllers/task.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Task } from './domain/entities/task.entity';
import { TaskSchema } from './infrastructure/schemas/task.schema';
import { TASK_REPOSITORY } from './domain/interfaces/task-repository.interface';
import { MongoTaskRepository } from './infrastructure/repositories/mongo-task-repository';
import { ProgramModule } from '../program/program.module';

@Module({
	imports: [ProgramModule, StorageModule, CoursesModule, MongooseModule.forFeature([{ name: Task.name, schema: TaskSchema }])],
	controllers: [TaskController],
	providers: [
		CreateTaskUseCase,
		{
			provide: TASK_REPOSITORY,
			useClass: MongoTaskRepository,
		},
	],
	exports: [],
})
export class TaskModule { }
