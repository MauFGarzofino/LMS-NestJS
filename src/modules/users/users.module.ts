import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './application/users.service';
import { UserController } from './presentation/controllers/user.controller';
import { User } from './domain/user.entity';
import { UserRepository } from './infrastructure/repositories/user.repository';
import { USERS_REPOSITORY } from './domain/user-repository';
import { UserSeeder } from 'src/seeders/user.seeder';

@Module({
	imports: [
		TypeOrmModule.forFeature([User]),
	],
	controllers: [UserController],
	providers: [
		UsersService,
		UserSeeder,
		{
			provide: USERS_REPOSITORY,
			useClass: UserRepository,
		},
	],
	exports: [UsersService, USERS_REPOSITORY, UserSeeder],
})
export class UsersModule {}
