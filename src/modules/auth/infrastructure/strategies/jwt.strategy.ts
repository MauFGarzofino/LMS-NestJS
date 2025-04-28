import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from 'src/modules/users/application/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
	constructor(
		configService: ConfigService,
		private readonly userService: UsersService,
	) {
		super({
			jwtFromRequest: ExtractJwt.fromExtractors([
				(req) => req?.cookies?.['access_token'],
			]),
			ignoreExpiration: false,
			secretOrKey: (() => {
				const secret = configService.get<string>('JWT_SECRET');
				if (!secret) {
					throw new Error('JWT_SECRET is not defined in the configuration.');
				}
				return secret;
			})(),
		});
	}

	async validate(payload: any, done: Function) {
		try {
			const user = await this.userService.findOne(payload.sub);
			if (!user)
				return done(new UnauthorizedException('Usuario no válido'), false);

			return done(null, {
				sub: user.id,
				roles: user.roles,
				email: user.email,
				carnet_de_identidad: user.ci,
			});
		} catch (err) {
			return done(err, false);
		}
	}
}
