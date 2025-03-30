import { Injectable } from '@nestjs/common';
import { ValidateFirebaseUserUseCase } from './use-cases/validate-firebase-user.use-case';
import { LoginWithGoogleUseCase } from './use-cases/login-with-google.use-case';
import { RefreshTokenUseCase } from './use-cases/refresh-token.use-case';
import { AuthTokens } from '../domain/auth-tokens.model';
import { GenerateTokenUseCase } from './use-cases/generate-token.use-case';
import { AuthServiceInterface } from '../domain/auth.interface';
import { User } from 'src/modules/users/domain/user.entity';
import { ValidateUserUseCase } from './use-cases/validate-user.use-case';

@Injectable()
export class AuthService implements AuthServiceInterface {
    constructor(
        private readonly validateUserUseCase: ValidateUserUseCase,
        private readonly firebaseUseCase: ValidateFirebaseUserUseCase,
        private readonly googleUseCase: LoginWithGoogleUseCase,
        private readonly refreshUseCase: RefreshTokenUseCase,
        private readonly generateTokenUseCase: GenerateTokenUseCase,
    ) { }

    validateUser(email: string, password: string): Promise<Partial<User>> {
        return this.validateUserUseCase.execute(email, password);
    }

    validateFirebaseUser(idToken: string): Promise<AuthTokens> {
        return this.firebaseUseCase.execute(idToken);
    }

    loginWithGoogle(profile: any): Promise<AuthTokens> {
        return this.googleUseCase.execute(profile);
    }

    refreshToken(refreshToken: string): Promise<AuthTokens> {
        return this.refreshUseCase.execute(refreshToken);
    }

    generateToken(user: any): Promise<AuthTokens> {
        return this.generateTokenUseCase.execute(user);
    }
}
