import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserSchema } from 'src/modules/users/infrastructure/schemas/User.schema';
import { UsersService } from './application/users.service';
import { UserController } from './presentation/controllers/user.controller';
import { USERS_REPOSITORY } from './domain/user-repository';
import { MongoUserRepository } from './infrastructure/repositories/mongo-users-repository';
import { User } from './domain/user.entity';
import { UserSeeder } from 'src/seeders/user.seeder';

@Module({
	imports: [
		MongooseModule.forFeature([
			{
				name: User.name,
				schema: UserSchema,
			},
		]),
	],
	controllers: [UserController],
	providers: [
		UsersService,
		UserSeeder,
		{
			provide: USERS_REPOSITORY,
			useClass: MongoUserRepository,
		},
	],
	exports: [UsersService, USERS_REPOSITORY, UserSeeder],
})
export class UsersModule {}
