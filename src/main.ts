import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { useContainer } from 'class-validator';
import validationOptions from './utils/validation-options';
import { ResolvePromisesInterceptor } from './utils/serializer.interceptor';
import * as cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });

  // Permitir validaciones con dependencias inyectadas
  useContainer(app.select(AppModule), { fallbackOnErrors: true });

  const configService = app.get(ConfigService);

  app.enableShutdownHooks();

  const apiPrefix = configService.getOrThrow<string>('API_PREFIX', { infer: true });

  app.setGlobalPrefix(apiPrefix, {
    exclude: ['/'],
  });

  // Validaciones globales
  app.useGlobalPipes(new ValidationPipe(validationOptions));

  // Interceptores globales
  app.useGlobalInterceptors(
    new ResolvePromisesInterceptor(), // Resuelve promesas en respuestas
    new ClassSerializerInterceptor(app.get(Reflector)), // Serializa respuestas
  );

  app.enableCors({
    origin: 'http://localhost:4200',
    credentials: true,
  });

  app.use(cookieParser())

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
