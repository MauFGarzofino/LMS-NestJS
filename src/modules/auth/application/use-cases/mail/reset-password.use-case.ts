import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { Inject } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import {
	RESET_PASSWORD_REPOSITORY,
	ResetPasswordRepository,
} from 'src/modules/auth/domain/interface/reset-password-repository.interface';
import { UserRepository, USERS_REPOSITORY } from 'src/modules/users/domain/user-repository';

@Injectable()
export class ResetPasswordUseCase {
	constructor(
		@Inject(USERS_REPOSITORY)
		private readonly usersRepo: UserRepository,

		@Inject(RESET_PASSWORD_REPOSITORY)
		private readonly repo: ResetPasswordRepository,
	) {}

	async execute(userId: string, newPassword: string): Promise<void> {
    	const user = await this.usersRepo.findOne(userId);
		if (!user) throw new NotFoundException('Usuario no encontrado');

		const hashed = await bcrypt.hash(newPassword, 10);
		await this.usersRepo.updatePassword(user.id, hashed);

		await this.repo.deleteCode(user.email);
	}
}
