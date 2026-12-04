// import { Injectable, NotFoundException } from '@nestjs/common';
// import { CreateUserDto } from '../../presentation/dtos/create-user.dto';
// import { User } from '../../domain/user.entity';
// import { UserRepository } from '../../domain/user-repository';
// import { InjectModel } from '@nestjs/mongoose';
// import { UserModel } from '../schemas/User.schema';
// import { mapToUser } from '../mappers/user.mapper';
// import { UpdateUserDto } from '../../presentation/dtos/update-user.dto';
// import { Types } from 'mongoose';
// import { filterDefinedFields } from 'src/utils/filter-defined-fileds';
// import { PaginationResult } from 'src/utils/types/pagination-result.interface';

// @Injectable()
// export class MongoUserRepository implements UserRepository {
// 	constructor(
// 		@InjectModel(User.name)
// 		private readonly userModel: UserModel,
// 	) {}

// 	async findAll(page: number, limit: number): Promise<PaginationResult<User>> {
// 		const skip = (page - 1) * limit;

// 		const [users, totalCount] = await Promise.all([
// 			this.userModel
// 				.find({ isActive: true })
// 				.skip(skip)
// 				.limit(limit)
// 				.lean()
// 				.then((docs) => docs.map(mapToUser)),

// 			this.userModel.countDocuments({ isActive: true }),
// 		]);

// 		return { results: users, totalCount };
// 	}

// 	async findOne(id: string): Promise<User> {
// 		const user = await this.userModel.findOne({ _id: new Types.ObjectId(id) }).lean();

// 		if (!user) {
// 			throw new NotFoundException('User not found');
// 		}

// 		return mapToUser(user);
// 	}

// 	async createUser(createUserDto: CreateUserDto): Promise<User> {
// 		const userCreated = await new this.userModel(createUserDto).save();

// 		return mapToUser(userCreated);
// 	}

// 	async updateUser(
// 	id: string,
// 	dto: UpdateUserDto,
// 	photoFile?: Express.Multer.File,
// 	diplomaFile?: Express.Multer.File
// 	): Promise<User> {
// 	// Si los archivos están presentes, puedes generar la URL o guardarlos
// 	if (photoFile) {
// 		dto.photoUrl = `/uploads/photos/${photoFile.filename}`;
// 	}

// 	if (diplomaFile) {
// 		dto.highSchoolDiplomaUrl = `/uploads/diplomas/${diplomaFile.filename}`;
// 	}

// 	const updateData = filterDefinedFields({
// 		firstName: dto.firstName,
// 		lastName: dto.lastName,
// 		email: dto.email,
// 		photoUrl: dto.photoUrl,
// 		ci: dto.ci,
// 		cu: dto.cu,
// 		birthDate: dto.birthDate,
// 		roles: dto.roles,
// 		phone: dto.phone,
// 		city: dto.city,
// 		country: dto.country,
// 		isActive: dto.isActive,
// 		gender: dto.gender,
// 		profession: dto.profession,
// 		professional: dto.professional,
// 		specialty: dto.specialty,
// 		academicDegree: dto.academicDegree,
// 		otherDegrees: dto.otherDegrees,
// 		highSchool: dto.highSchool,
// 		degreeDate: dto.degreeDate,
// 		highSchoolDiplomaUrl: dto.highSchoolDiplomaUrl,
// 		semester: dto.semester,
// 		programId: dto.programId,
// 		defaultPassword: dto.defaultPassword,
		
// 	});

// 	const updatedUser = await this.userModel
// 		.findByIdAndUpdate(id, updateData, {
// 		new: true,
// 		runValidators: true,
// 		})
// 		.exec();

// 	if (!updatedUser) {
// 		throw new NotFoundException('User not found');
// 	}

// 	return mapToUser(updatedUser);
// 	}


// 	async deleteUser(id: string): Promise<User> {
// 		const userToDelete = await this.userModel.findById(id).lean();
// 		if (!userToDelete) {
// 			throw new NotFoundException('User not found');
// 		}

// 		const now = new Date();

// 		const updatedUser = await this.userModel.findByIdAndUpdate(
// 			id,
// 			{
// 				isActive: false,
// 				email: userToDelete.email + '_deleted',
// 				ci: userToDelete.ci + '_deleted',
// 				deletedAt: now,
// 			},
// 			{ new: true },
// 		);

// 		if (!updatedUser) {
// 			throw new NotFoundException('User not found');
// 		}

// 		return mapToUser(updatedUser);
// 	}

// 	async findByEmail(email: string): Promise<User | null> {
// 		const user = await this.userModel.findOne({ email, isActive: true }).lean();
// 		return user ? mapToUser(user) : null;
// 	}

// 	async updatePassword(userId: string, newPassword: string): Promise<void> {
// 		const updated = await this.userModel.findByIdAndUpdate(userId, { $set: { password: newPassword } }, { new: true });

// 		if (!updated) {
// 			throw new NotFoundException('No se encontró el usuario para actualizar la contraseña.');
// 		}
// 	}
// }
