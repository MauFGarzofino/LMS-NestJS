import { Module } from '@nestjs/common';
import { AuthController } from './presentation/controllers/auth.controller';
import { AuthService } from './application/auth.service';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from '../users/users.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './infrastructure/strategies/local.strategy';
import { JwtStrategy } from './infrastructure/strategies/jwt.strategy';
import { FirebaseAdminProviderModule } from './infrastructure/firebase/firebase-admin.provider';
import { GoogleStrategy } from './infrastructure/strategies/google.strategy';
import { ValidateUserUseCase } from './application/use-cases/validate-user.use-case';
import { GenerateTokenUseCase } from './application/use-cases/generate-token.use-case';
import { RefreshTokenUseCase } from './application/use-cases/refresh-token.use-case';
import { ValidateFirebaseUserUseCase } from './application/use-cases/validate-firebase-user.use-case';
import { MicrosoftStrategy } from './infrastructure/strategies/microsoft.strategy';
import { LoginWithOAuthProviderUseCase } from './application/use-cases/login-with-oauth-provider.use-case';

@Module({
    imports: [
        FirebaseAdminProviderModule,
        PassportModule,
        UsersModule,
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => {
                const secret = configService.getOrThrow<string>('JWT_SECRET');
                return {
                    secret,
                    signOptions: { expiresIn: '1h' },
                };
            },
        }),
    ],
    controllers: [AuthController],
    providers: [AuthService, LocalStrategy, JwtStrategy, GoogleStrategy, MicrosoftStrategy,
        ValidateFirebaseUserUseCase,
        RefreshTokenUseCase,
        GenerateTokenUseCase,
        ValidateUserUseCase,
        LoginWithOAuthProviderUseCase,
    ],
    exports: [AuthService]
})
export class AuthModule { }