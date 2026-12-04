import { Module, Logger } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TypeOrmModule } from '@nestjs/typeorm';

//Orden de archivos
//1. AUTH
import { AuthModule } from './modules/auth/auth.module';

//2.CourseP
import { CoursePModule } from './modules/courseP/course.module';

//3 EnrollmentCode
import { EnrollmentCodeModule } from './modules/enrollmentcode/enrollmentcode.module';

//4Facultad
import {FacultyModule} from './modules/faculty/faculty.module';

//5 Programa
import { ProgramModule } from './modules/program/program.module';

//6 Progress
import { ProgressModule } from './modules/progressP/progress.module';

//7 Question
import { QuestionModule } from './modules/question/question.module';

//8 QuestionOption
import { QuestionOptionModule } from './modules/questionoption/question-option.module';

//9 Storage
import { StorageModule } from './modules/storage/storage.module';

//10 subtopic
import { SubtopicModule } from './modules/subtopic/subtopic.module';

//11 subtopicProgress
import { SubtopicProgressModule } from './modules/subtopicprogress/subtopic-progress.module';

//12 Task
import { TaskModule } from './modules/tasks/task.module';

//13 Topic
import { TopicModule } from './modules/topic/topic.module';

//14 TopicProgress
import { TopicProgressModule } from './modules/topicprogress/topic-progress.module';

//15Unidad
import { UnidadModule } from './modules/unidad/unidad.module';

//16 UnidadProgress
import { UnitProgressModule } from './modules/unitprogress/unit-progress.module';

//17 User Module
import { UsersModule } from './modules/users/users.module';

//18 Configuración de la aplicación
import { configOptions } from './config/config-options';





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
    CoursePModule,
    EnrollmentCodeModule,
    FacultyModule,
    ProgramModule,
    ProgressModule,
    QuestionModule,
    QuestionOptionModule,
    StorageModule,
    SubtopicModule,
    SubtopicProgressModule,
    TaskModule,
    TopicModule,
    TopicProgressModule,
    UnidadModule,
    UnitProgressModule,
    UsersModule,

    // UsersModule,
    // CoursePModule,
    // AuthModule,
    // ProgressModule,
    // StorageModule,
    // TaskModule,
  ],
})
export class AppModule {}
