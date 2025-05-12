import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { StorageController } from './presentation/controllers/storage.controller';
import { limitUploadSize } from 'src/utils/middleware/content-length.middleware';

@Module({
	controllers: [StorageController],
})
export class StorageModule implements NestModule {
	configure(consumer: MiddlewareConsumer) {
		consumer.apply(limitUploadSize(10 * 1024 * 1024, 'archivo de tarea')).forRoutes('storage/upload/tasks');
		consumer.apply(limitUploadSize(1000 * 1024 * 1024, 'video de tópico')).forRoutes('storage/upload/videos');
		consumer.apply(limitUploadSize(20 * 1024 * 1024, 'recurso adjunto')).forRoutes('storage/upload/resources');
	}
}
