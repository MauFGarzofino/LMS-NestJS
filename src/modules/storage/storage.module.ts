import { forwardRef, MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { StorageController } from './presentation/controllers/storage.controller';
import { limitUploadSize } from 'src/utils/middleware/content-length.middleware';
import { MongooseModule } from '@nestjs/mongoose';
import { FileResource } from './domain/file-resource.entity';
import { FileResourceSchema } from './infrastructure/file-resource.schema';
import { SaveFileUseCase } from './application/save-file.use-case';
import { GetFilesByCourseUseCase } from './application/get-file-by-course.use-case';
import { DeleteFileUseCase } from './application/delete-file.use-case';
import { FILE_STORAGE_REPOSITORY } from './domain/file-storage-repository.interface';
import { MongoFileStorageRepository } from './infrastructure/mongo-file-storage.repository';
import { StreamVideoUseCase } from './application/stream-video.use-case';
import { CoursesModule } from '../courses/courses.module';

@Module({
	imports: [
		forwardRef(() => CoursesModule),
		MongooseModule.forFeature([{ name: FileResource.name, schema: FileResourceSchema }]),
	],
	controllers: [StorageController],
	providers: [
		SaveFileUseCase,
		GetFilesByCourseUseCase,
		DeleteFileUseCase,
		StreamVideoUseCase,
		{
			provide: FILE_STORAGE_REPOSITORY,
			useClass: MongoFileStorageRepository,
		},
	],
	exports: [GetFilesByCourseUseCase],
})
export class StorageModule implements NestModule {
	configure(consumer: MiddlewareConsumer) {
		consumer.apply(limitUploadSize(10 * 1024 * 1024, 'archivo de tarea')).forRoutes('storage/upload/tasks');
		consumer.apply(limitUploadSize(1000 * 1024 * 1024, 'video de tópico')).forRoutes('storage/upload/videos');
		consumer.apply(limitUploadSize(20 * 1024 * 1024, 'recurso adjunto')).forRoutes('storage/upload/resources');
	}
}
