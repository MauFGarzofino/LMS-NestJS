import {
	BadRequestException,
	Inject,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { hash, genSaltSync } from 'bcrypt';
import { User } from '../domain/user.entity';
import { CreateUserDto } from '../presentation/dtos/create-user.dto';
import { UpdateUserDto } from '../presentation/dtos/update-user.dto';
import {
	UserRepository,
	USERS_REPOSITORY,
} from '../domain/user-repository';

@Injectable()
export class UsersService {
	constructor(
		@Inject(USERS_REPOSITORY)
		private readonly userRepository: UserRepository,
	) {}

	async findAll(
		page: number,
		limit: number,
	): Promise<{ results: User[]; totalCount: number }> {
		return this.userRepository.findAll(page, limit);
	}

	async findOne(id: string): Promise<User> {
		return this.userRepository.findOne(id);
	}

	async createUser(
		createUserDto: CreateUserDto,
		photoFile?: Express.Multer.File,
		diplomaFile?: Express.Multer.File,
	): Promise<User> {
		const salt = genSaltSync(10);
		const hashedPassword = await hash(createUserDto.ci, salt);

		const user: Partial<User> = {
			firstName: createUserDto.firstName,
			lastName: createUserDto.lastName,
			email: createUserDto.email,
			photoUrl: photoFile?.filename,
			ci: createUserDto.ci,
			cu: createUserDto.cu,
			birthDate: new Date(createUserDto.birthDate),
			password: hashedPassword,
			roles: createUserDto.roles,
			phone: createUserDto.phone,
			city: createUserDto.city,
			country: createUserDto.country,
			isActive: createUserDto.isActive ?? true,
			gender: createUserDto.gender,
			profession: createUserDto.profession,
			professional: createUserDto.professional,
			specialty: createUserDto.specialty,
			academicDegree: createUserDto.academicDegree,
			otherDegrees: createUserDto.otherDegrees,
			highSchool: createUserDto.highSchool,
			degreeDate: createUserDto.degreeDate
				? new Date(createUserDto.degreeDate)
				: undefined,
			highSchoolDiplomaUrl: diplomaFile?.filename,
			semester: createUserDto.semester ?? 1,
			programId: createUserDto.programId,
		};

		return this.userRepository.createUser(user);
	}

	async updateUser(
		id: string,
		updateUserDto: UpdateUserDto,
		photoFile?: Express.Multer.File,
		diplomaFile?: Express.Multer.File,
	): Promise<User> {
		if (photoFile) {
			updateUserDto.photoUrl = photoFile.filename;
		}

		if (diplomaFile) {
			updateUserDto.highSchoolDiplomaUrl = diplomaFile.filename;
		}

		const updateData: Partial<User> = {
			...updateUserDto,
			birthDate: updateUserDto.birthDate
				? new Date(updateUserDto.birthDate)
				: undefined,
			degreeDate: updateUserDto.degreeDate
				? new Date(updateUserDto.degreeDate)
				: undefined,
		};

		return this.userRepository.updateUser(id, updateData);
	}

	async deleteUser(id: string): Promise<User> {
		const userToDelete = await this.userRepository.findOne(id);

		if (!userToDelete) {
			throw new NotFoundException('User not found');
		}

		if (!userToDelete.isActive) {
			throw new BadRequestException('El usuario ya ha sido desactivado previamente.');
		}

		return this.userRepository.deleteUser(id);
	}

	async findByEmail(email: string): Promise<User | null> {
		return this.userRepository.findByEmail(email);
	}
}