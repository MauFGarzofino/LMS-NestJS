import { AuthTokens } from './auth-tokens.model';
import { User } from 'src/modules/users/domain/user.entity';

export interface AuthServiceInterface {
  validateFirebaseUser(idToken: string): Promise<AuthTokens>;
  loginWithOauthProvider(profile: User): Promise<AuthTokens>;
  refreshToken(refreshToken: string): Promise<AuthTokens>;
  generateToken(user: User): Promise<AuthTokens>;
  validateUser(email: string, password: string): Promise<Partial<User>>;
}
