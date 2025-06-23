import { AuthTokens } from '../entities/auth-tokens.model';
import { User } from 'src/modules/users/domain/user.entity';

export interface AuthServiceInterface {
	loginWithOauthProvider(profile: User): Promise<AuthTokens>;
	refreshToken(refreshToken: string): Promise<AuthTokens>;
	generateToken(user: User): Promise<AuthTokens>;
	validateUser(email: string, password: string): Promise<Partial<User>>;
	changePassword(userId: string, currentPassword: string, newPassword: string): Promise<void>;
}
