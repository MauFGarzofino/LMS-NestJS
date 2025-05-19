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
		@Inject(RESET_PASSWORD_REPOSITORY)
		private readonly repo: ResetPasswordRepository,

		@Inject(USERS_REPOSITORY)
		private readonly usersRepo: UserRepository,
	) {}

	async execute(email: string, code: string, newPassword: string): Promise<void> {
		const record = await this.repo.findByEmail(email);
		if (!record) throw new NotFoundException('No se encontró una solicitud de código');
		if (record.code !== code) throw new BadRequestException('Código incorrecto');
		if (record.isExpired()) throw new BadRequestException('Código expirado');
		if (record.isUsed()) throw new BadRequestException('Código ya fue utilizado');

		const user = await this.usersRepo.findByEmail(email);
		if (!user) throw new NotFoundException('Usuario no encontrado');

		const hashed = await bcrypt.hash(newPassword, 10);
		await this.usersRepo.updatePassword(user.id, hashed);

		record.markAsUsed();
		await this.repo.saveCode(record);
	}
}
