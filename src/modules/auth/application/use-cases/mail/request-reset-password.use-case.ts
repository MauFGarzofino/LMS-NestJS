import { Injectable } from '@nestjs/common';
import { Inject } from '@nestjs/common';
import { ResetPasswordCode } from 'src/modules/auth/domain/entities/reset-password-code.entity';
import { MAILER_INTERFACE, MailerInterface } from 'src/modules/auth/domain/interface/mailer.interface';
import {
	RESET_PASSWORD_REPOSITORY,
	ResetPasswordRepository,
} from 'src/modules/auth/domain/interface/reset-password-repository.interface';
import { UserRepository, USERS_REPOSITORY } from 'src/modules/users/domain/user-repository';

@Injectable()
export class RequestResetPasswordUseCase {
	constructor(
		@Inject(RESET_PASSWORD_REPOSITORY)
		private readonly repo: ResetPasswordRepository,

		@Inject(MAILER_INTERFACE)
		private readonly mailer: MailerInterface,

		@Inject(USERS_REPOSITORY)
		private readonly usersRepo: UserRepository,
	) {}

	async execute(email: string): Promise<void> {
		const user = await this.usersRepo.findByEmail(email);
		if (!user) {
			return;
		}
		const code = Math.floor(100000 + Math.random() * 900000).toString();
		const now = new Date();
		const expiresAt = new Date(now.getTime() + 10 * 60000); // 10 minutos

		const resetCode = new ResetPasswordCode({
			email,
			code,
			createdAt: now,
			expiresAt,
			used: false,
		});

		await this.repo.saveCode(resetCode);

		await this.mailer.sendMail(email, code);
	}
}
