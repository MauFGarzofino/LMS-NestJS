import { Module } from '@nestjs/common';
import { AuthController } from './presentation/controllers/auth.controller';
import { AuthService } from './application/auth.service';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from '../users/users.module';
import { ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './infrastructure/strategies/local.strategy';
import { JwtStrategy } from './infrastructure/strategies/jwt.strategy';
import { GoogleStrategy } from './infrastructure/strategies/google.strategy';
import { ValidateUserUseCase } from './application/use-cases/validate-user.use-case';
import { GenerateTokenUseCase } from './application/use-cases/generate-token.use-case';
import { RefreshTokenUseCase } from './application/use-cases/refresh-token.use-case';
import { MicrosoftStrategy } from './infrastructure/strategies/microsoft.strategy';
import { LoginWithOAuthProviderUseCase } from './application/use-cases/login-with-oauth-provider.use-case';
import { MAILER_INTERFACE } from './domain/interface/mailer.interface';
import { NodemailerService } from './infrastructure/repositories/mailer.service';
import { RESET_PASSWORD_REPOSITORY } from './domain/interface/reset-password-repository.interface';
import { MongoResetPasswordRepository } from './infrastructure/repositories/mongo-reset-password.repository';
import { ResetPasswordUseCase } from './application/use-cases/mail/reset-password.use-case';
import { RequestResetPasswordUseCase } from './application/use-cases/mail/request-reset-password.use-case';
import { MongooseModule } from '@nestjs/mongoose';
import { ResetPasswordCode } from './domain/entities/reset-password-code.entity';
import { ResetPasswordCodeSchemaDef } from './infrastructure/schemas/reset-password-code.schema';
import { ChangePasswordUseCase } from './application/use-cases/change-password.use-case';
import { VerifyResetCodeUseCase } from './application/use-cases/mail/verify-reset-code.use-case';

@Module({
	imports: [
		PassportModule,
		UsersModule,
		JwtModule.registerAsync({
			inject: [ConfigService],
			useFactory: (configService: ConfigService) => {
				const secret = configService.getOrThrow<string>('JWT_SECRET');
				return {
					secret,
					expiresIn: configService.get<string>('JWT_EXPIRES_IN') || '1h',
				};
			},
		}),
		MongooseModule.forFeature([{ name: ResetPasswordCode.name, schema: ResetPasswordCodeSchemaDef }]),
	],
	controllers: [AuthController],
	providers: [
		AuthService,
		LocalStrategy,
		JwtStrategy,
		GoogleStrategy,
		MicrosoftStrategy,
		RefreshTokenUseCase,
		GenerateTokenUseCase,
		ValidateUserUseCase,
		LoginWithOAuthProviderUseCase,
		ChangePasswordUseCase,
		{
			provide: MAILER_INTERFACE,
			useClass: NodemailerService,
		},
		{
			provide: RESET_PASSWORD_REPOSITORY,
			useClass: MongoResetPasswordRepository,
		},
		ResetPasswordUseCase,
		RequestResetPasswordUseCase,
		VerifyResetCodeUseCase,
	],
	exports: [AuthService, RESET_PASSWORD_REPOSITORY],
})
export class AuthModule {}
