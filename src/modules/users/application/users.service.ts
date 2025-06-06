import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { User } from '../domain/user.entity';
import { CreateUserDto } from '../presentation/dtos/create-user.dto';
import { UserRepository, USERS_REPOSITORY } from '../domain/user-repository';
import { hash } from 'bcrypt';
import { UpdateUserDto } from '../presentation/dtos/update-user.dto';

@Injectable()
export class UsersService {
	constructor(
		@Inject(USERS_REPOSITORY)
		private readonly userRepository: UserRepository,
	) {}

	async findAll(page: number, limit: number): Promise<{ results: User[]; totalCount: number }> {
		return this.userRepository.findAll(page, limit);
	}

	async findOne(id: string): Promise<User> {
		return await this.userRepository.findOne(id);
	}

	async createUser(createUserDto: CreateUserDto): Promise<User> {
		const salt = bcrypt.genSaltSync(10);
		const hashedPassword = await hash(createUserDto.password, salt);

		const user: Partial<User> = {
			firstName: createUserDto.firstName,
			lastName: createUserDto.lastName,
			email: createUserDto.email,
			photoUrl: createUserDto.photoUrl,
			ci: createUserDto.ci,
			cu: createUserDto.cu,
			birthDate: createUserDto.birthDate,
			password: hashedPassword,
			roles: createUserDto.roles,
			phone: createUserDto.phone,
			city: createUserDto.city,
			country: createUserDto.country,
			isActive: createUserDto.isActive,
		};

		return this.userRepository.createUser(user);
	}

	async updateUser(id: string, updateUserDto: UpdateUserDto): Promise<User> {
		return await this.userRepository.updateUser(id, updateUserDto);
	}

	async deleteUser(id: string): Promise<User> {
		const userToDelete = await this.userRepository.findOne(id);

		if (!userToDelete) {
			throw new NotFoundException('User not found');
		}

		if (userToDelete.isActive === false) {
			throw new BadRequestException('El usuario ya ha sido desactivado previamente.');
		}
		return await this.userRepository.deleteUser(id);
	}

	async findByEmail(email: string): Promise<User | null> {
		return await this.userRepository.findByEmail(email);
	}
}
