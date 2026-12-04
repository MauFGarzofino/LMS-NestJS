import { Module } from '@nestjs/common';
import { StorageModule } from '../storage/storage.module';
import { CoursePModule } from 'src/modules/courseP/course.module';
import { CreateTaskUseCase } from './application/use-cases/tasks/create-task.use-case';
import { TaskController } from './presentation/controllers/task.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Task } from './domain/entities/task.entity';
import { TaskSchema } from './infrastructure/schemas/task.schema';
import { TASK_REPOSITORY } from './domain/interfaces/task-repository.interface';
import { MongoTaskRepository } from './infrastructure/repositories/mongo-task-repository';

@Module({
	imports: [StorageModule, CoursePModule, MongooseModule.forFeature([{ name: Task.name, schema: TaskSchema }])],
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
export class TaskModule {}
