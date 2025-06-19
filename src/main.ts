import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { useContainer } from 'class-validator';
import validationOptions from './utils/validation-options';
import { ResolvePromisesInterceptor } from './utils/serializer.interceptor';
import * as cookieParser from 'cookie-parser';
import { ErrorResponseInterceptor } from './utils/error-response.interceptor';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	// Permitir validaciones con dependencias inyectadas
	useContainer(app.select(AppModule), { fallbackOnErrors: true });

	const configService = app.get(ConfigService);

	app.enableShutdownHooks();

	app.enableCors({
		origin: 'http://localhost:4200',
		credentials: true,
	});
	
	const apiPrefix = configService.getOrThrow<string>('API_PREFIX', {
		infer: true,
	});

	app.setGlobalPrefix(apiPrefix, {
		exclude: ['/'],
	});

	// Validaciones globales
	app.useGlobalPipes(new ValidationPipe(validationOptions));

	// Interceptores globales
	app.useGlobalInterceptors(
		new ResolvePromisesInterceptor(), // Resuelve promesas en respuestas
		new ClassSerializerInterceptor(app.get(Reflector)), // Serializa respuestas
		new ErrorResponseInterceptor(), // Intercepta errores
	);

	// Configuración de Swagger
	const swaggerConfig = new DocumentBuilder()
		.setTitle('U-Virtual API')
		.setDescription('Documentación de la API del LMS')
		.setVersion('1.0')
		.addCookieAuth('access_token')
		.build();

	const document = SwaggerModule.createDocument(app, swaggerConfig);

	SwaggerModule.setup('api', app, document);

	app.use(cookieParser());

	await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
