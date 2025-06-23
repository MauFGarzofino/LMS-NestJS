import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { RequestWithUser } from 'src/utils/types/request-with-user';

@Injectable()
export class ResetTokenGuard implements CanActivate {
	constructor(private readonly jwtService: JwtService) {}

	async canActivate(context: ExecutionContext): Promise<boolean> {
		const req = context.switchToHttp().getRequest<RequestWithUser>();
		const token = req.cookies?.reset_token;

		if (!token) throw new UnauthorizedException('Token de recuperación ausente');

		try {
			const payload = await this.jwtService.verifyAsync(token, {
				secret: process.env.JWT_RESET_SECRET,
			});
			req.user = payload;
			return true;
		} catch {
			throw new UnauthorizedException('Token inválido o expirado');
		}
	}
}
