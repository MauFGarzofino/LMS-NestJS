import { Injectable, Inject, NotFoundException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import {
	RESET_PASSWORD_REPOSITORY,
	ResetPasswordRepository,
} from 'src/modules/auth/domain/interface/reset-password-repository.interface';
import { USERS_REPOSITORY, UserRepository } from 'src/modules/users/domain/user-repository';

@Injectable()
export class VerifyResetCodeUseCase {
	constructor(
		@Inject(RESET_PASSWORD_REPOSITORY)
		private readonly repo: ResetPasswordRepository,
		private readonly jwtService: JwtService,

		@Inject(USERS_REPOSITORY)
		private readonly usersRepo: UserRepository,
	) {}

	async execute(email: string, code: string): Promise<string> {
		const record = await this.repo.findByEmail(email);
		if (!record) throw new NotFoundException('No existe una solicitud de cambio de contraseña');
		if (record.code !== code) throw new BadRequestException('Código incorrecto');
		if (record.isExpired()) throw new BadRequestException('El código ha expirado');
		if (record.isUsed()) throw new BadRequestException('El código ya fue usado');

		const user = await this.usersRepo.findByEmail(email);
		if (!user) throw new NotFoundException('Usuario no encontrado');

		const payload = { sub: user.id };
		return this.jwtService.sign(payload, {
			secret: process.env.JWT_RESET_SECRET,
			expiresIn: '10m',
		});
	}
}
