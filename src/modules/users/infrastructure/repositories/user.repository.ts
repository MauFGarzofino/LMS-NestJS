import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../domain/user.entity';
import { UserRepository as IUserRepository } from '../../domain/user-repository';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { filterDefinedFields } from 'src/utils/filter-defined-fileds';

@Injectable()
export class UserRepository implements IUserRepository {
	constructor(
		@InjectRepository(User)
		private readonly repository: Repository<User>,
	) {}

	async findAll(page = 1, limit = 10): Promise<PaginationResult<User>> {
		const skip = (page - 1) * limit;

		const [results, totalCount] = await this.repository.findAndCount({
			where: { isActive: true },
			skip,
			take: limit,
		});

		return { results, totalCount };
	}

	async findOne(id: string): Promise<User> {
		const user = await this.repository.findOne({ where: { id } });
		if (!user) throw new NotFoundException('User not found');
		return user;
	}

	async createUser(user: Partial<User>): Promise<User> {
		const newUser = this.repository.create(user);
		return this.repository.save(newUser);
	}

	async updateUser(id: string, partial: Partial<User>): Promise<User> {
		await this.repository.update(id, filterDefinedFields(partial));
		const updated = await this.findOne(id);
		return updated;
	}

	async deleteUser(id: string): Promise<User> {
		const user = await this.findOne(id);
		const now = new Date();
		const updated = await this.repository.save({
			...user,
			isActive: false,
			email: `${user.email}_deleted`,
			ci: `${user.ci}_deleted`,
			deletedAt: now,
		});
		return updated;
	}

	async findByEmail(email: string): Promise<User | null> {
		return this.repository.findOne({ where: { email, isActive: true } });
	}

	async updatePassword(userId: string, newPassword: string): Promise<void> {
		const result = await this.repository.update(userId, { password: newPassword });
		if (result.affected === 0) {
			throw new NotFoundException('No se encontró el usuario para actualizar la contraseña.');
		}
	}
}
