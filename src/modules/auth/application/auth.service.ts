import { Injectable } from '@nestjs/common';
import { RefreshTokenUseCase } from './use-cases/refresh-token.use-case';
import { AuthTokens } from '../domain/entities/auth-tokens.model';
import { GenerateTokenUseCase } from './use-cases/generate-token.use-case';
import { AuthServiceInterface } from '../domain/interface/auth.interface';
import { User } from 'src/modules/users/domain/user.entity';
import { ValidateUserUseCase } from './use-cases/validate-user.use-case';
import { LoginWithOAuthProviderUseCase } from './use-cases/login-with-oauth-provider.use-case';
import { ChangePasswordUseCase } from './use-cases/change-password.use-case';

@Injectable()
export class AuthService implements AuthServiceInterface {
	constructor(
		private readonly validateUserUseCase: ValidateUserUseCase,
		private readonly refreshUseCase: RefreshTokenUseCase,
		private readonly generateTokenUseCase: GenerateTokenUseCase,
		private readonly oauthUseCase: LoginWithOAuthProviderUseCase,
		private readonly changePasswordUseCase: ChangePasswordUseCase,
	) {}
	validateUser(email: string, password: string): Promise<Partial<User>> {
		return this.validateUserUseCase.execute(email, password);
	}

	loginWithOauthProvider(profile: User): Promise<AuthTokens> {
		return this.oauthUseCase.execute(profile);
	}

	refreshToken(refreshToken: string): Promise<AuthTokens> {
		return this.refreshUseCase.execute(refreshToken);
	}

	generateToken(user: User): Promise<AuthTokens> {
		return this.generateTokenUseCase.execute(user);
	}

	changePassword(userId: string, currentPassword: string, newPassword: string): Promise<void> {
		return this.changePasswordUseCase.execute(userId, currentPassword, newPassword);
	}
}
