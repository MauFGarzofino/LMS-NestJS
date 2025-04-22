import { ExecutionContext, Injectable, mixin } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ConfigService } from '@nestjs/config';

export function BaseOAuthGuard(strategy: string) {
	@Injectable()
	class OAuthGuardMixin extends AuthGuard(strategy) {
		constructor(public readonly configService: ConfigService) {
			super();
		}

		handleRequest(err: any, user: any, info: any, context: ExecutionContext) {
			const request = context.switchToHttp().getRequest();
			const response = context.switchToHttp().getResponse();
			const frontendUrl = this.configService.getOrThrow<string>('frontend.url');

			if (request.query?.error === 'access_denied') {
				response.redirect(`${frontendUrl}/auth/login?error=access_denied`);
				return null;
			}

			if (err || !user) {
				response.redirect(`${frontendUrl}/auth/login?error=auth_failed`);
				return null;
			}

			return user;
		}
	}

	return mixin(OAuthGuardMixin);
}
