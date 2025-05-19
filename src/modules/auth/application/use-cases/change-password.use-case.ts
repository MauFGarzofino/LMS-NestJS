import { Injectable, Inject, NotFoundException, BadRequestException } from '@nestjs/common';
import { compare } from 'bcrypt';
import { USERS_REPOSITORY, UserRepository } from 'src/modules/users/domain/user-repository';
import * as bcrypt from 'bcrypt';

@Injectable()
export class ChangePasswordUseCase {
	constructor(
		@Inject(USERS_REPOSITORY)
		private readonly usersRepo: UserRepository,
	) {}

	async execute(userId: string, currentPassword: string, newPassword: string): Promise<void> {
		const user = await this.usersRepo.findOne(userId);
		if (!user) throw new NotFoundException('Usuario no encontrado');

		const match = await compare(currentPassword, user.password);
		if (!match) throw new BadRequestException('La contraseña actual es incorrecta');

		const hashed = await bcrypt.hash(newPassword, 10);
		await this.usersRepo.updatePassword(userId, hashed);
	}
}
