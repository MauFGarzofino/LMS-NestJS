import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UserSeeder } from './seeders/user.seeder';
import { FacultySeeder } from './seeders/faculty.seeder';
import { ProgramSeeder } from './seeders/program.seeder';
import { CourseSeeder } from './seeders/course.seeder';

async function bootstrap() {
	const app = await NestFactory.createApplicationContext(AppModule);
	const userSeeder = app.get(UserSeeder);
	await app.get(FacultySeeder).run();
	await app.get(ProgramSeeder).run();
    await app.get(CourseSeeder).run();

	await userSeeder.run();

	await app.close();
}
bootstrap();
