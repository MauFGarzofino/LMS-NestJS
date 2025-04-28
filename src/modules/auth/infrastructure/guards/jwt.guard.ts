import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TokenExpiredError } from 'jsonwebtoken';

@Injectable()
export class JwtGuard extends AuthGuard('jwt') {
	handleRequest(err, user, info) {
		console.log('🔎 err:', err);
		console.log('🔎 info:', info);
		if (err || !user) {
			if (info instanceof TokenExpiredError) {
				throw new UnauthorizedException(
					'Tu sesión ha expirado. Inicia sesión nuevamente.',
				);
			}
			throw new UnauthorizedException('No autorizado o token inválido.');
		}
		return user;
	}
}
