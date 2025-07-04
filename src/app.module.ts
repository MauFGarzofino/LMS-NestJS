import { Module, Logger } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TypeOrmModule } from '@nestjs/typeorm';

import { configOptions } from './config/config-options';
import { UsersModule } from './modules/users/users.module';
import { CoursesModule } from './modules/courses/courses.module';
import { AuthModule } from './modules/auth/auth.module';
import { ProgressModule } from './modules/progress/progress.module';
import { StorageModule } from './modules/storage/storage.module';
import { TaskModule } from './modules/tasks/task.module';
import { FacultyModule } from './modules/faculty/faculty.module';
import { ProgramModule } from './modules/program/program.module';

const logger = new Logger('AppModule');

@Module({
  imports: [
    // Carga de variables .env
    ConfigModule.forRoot(configOptions),

    // Conexión a MongoDB
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const mongoConfig = configService.get('mongo');
        if (!mongoConfig || !mongoConfig.uri) {
          logger.error('MongoDB URI is not defined in the configuration.');
          throw new Error('MongoDB URI is not defined.');
        }

        logger.log(`✅ Conectando a MongoDB en: ${mongoConfig.uri}`);
        return {
          uri: mongoConfig.uri,
        };
      },
    }),

    // Conexión a PostgreSQL
    TypeOrmModule.forRootAsync({
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => {
          const db = configService.get('postgres');

          if (!db) {
          logger.error('❌ No se encontró la configuración de PostgreSQL.');
          throw new Error('Configuración de PostgreSQL no válida');
          }

          logger.log(`✅ Configuración PostgreSQL:
        Host: ${db.host}
        Puerto: ${db.port}
        Usuario: ${db.user}
        Base de datos: ${db.database}
        `);

          return {
          type: 'postgres',
          host: db.host,
          port: db.port,
          username: db.user,
          password: db.password,
          database: db.database,
          autoLoadEntities: true,
          synchronize: true, // ⚠️ Solo en desarrollo
          };
        },
    }),

    // Módulos funcionales
    AuthModule,
    UsersModule,
    FacultyModule,
    ProgramModule,
    CoursesModule,
    ProgressModule,
    StorageModule,
    TaskModule,
  ],
})
export class AppModule {}
