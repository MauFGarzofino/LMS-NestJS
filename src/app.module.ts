import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './modules/users/users.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { configOptions } from './config/config-options';
import { CoursesModule } from './modules/courses/courses.module';
import { AuthModule } from './modules/auth/auth.module';
import { ProgressModule } from './modules/progress/progress.module';
import { StorageModule } from './modules/storage/storage.module';
import { TaskModule } from './modules/tasks/task.module';

@Module({
	imports: [
		ConfigModule.forRoot(configOptions),
		MongooseModule.forRootAsync({
			imports: [ConfigModule, AuthModule],
			inject: [ConfigService],
			useFactory: (configService: ConfigService) => {
				const mongoConfig = configService.get('mongo');

				if (!mongoConfig || !mongoConfig.uri) {
					throw new Error('MongoDB URI is not defined in the configuration.');
				}

				return {
					uri: mongoConfig.uri,
				};
			},
		}),
		UsersModule,
		CoursesModule,
		AuthModule,
		ProgressModule,
		StorageModule,
		TaskModule,
	],
	controllers: [],
	providers: [],
})
export class AppModule {}
