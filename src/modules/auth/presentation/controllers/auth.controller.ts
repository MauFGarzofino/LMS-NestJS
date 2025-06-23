import { Controller, Post, UseGuards, Get, Req, Res, UnauthorizedException, Body, HttpStatus } from '@nestjs/common';
import { AuthService } from '../../application/auth.service';
import { LocalGuard } from '../../infrastructure/guards/local.guard';
import { Request } from 'express';
import { JwtGuard } from '../../infrastructure/guards/jwt.guard';
import { Response } from 'express';
import { UserNotRegisteredException } from '../exceptions/user-not-registered.exception';
import { MicrosoftOauthGuard } from '../../infrastructure/guards/microsoft-oauth.guad';
import { RequestWithUser } from 'src/utils/types/request-with-user';
import { ConfigService } from '@nestjs/config';
import { GoogleOAuthGuard } from '../../infrastructure/guards/google-oauth.guard';
import { ApiBody, ApiOperation, ApiSecurity } from '@nestjs/swagger';
import { AuthPayloadDto } from '../dto/auth.dto';
import { RequestResetPasswordDto } from '../dto/request-reset-password.dto';
import { ResetPasswordUseCase } from '../../application/use-cases/mail/reset-password.use-case';
import { RequestResetPasswordUseCase } from '../../application/use-cases/mail/request-reset-password.use-case';
import { ChangePasswordDto } from '../dto/change-password.dto';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { VerifyResetCodeDto } from '../dto/verify-code.dto';
import { VerifyResetCodeUseCase } from '../../application/use-cases/mail/verify-reset-code.use-case';
import { ResetTokenGuard } from '../../infrastructure/guards/reset-token.guard';
import { NewPasswordDto } from '../dto/new-password.dto';

@Controller('auth')
export class AuthController {
	constructor(
		private readonly authService: AuthService,
		private readonly configService: ConfigService,
		private readonly requestResetUseCase: RequestResetPasswordUseCase,
		private readonly resetPasswordUseCase: ResetPasswordUseCase,
		private readonly verifyResetCodeUseCase: VerifyResetCodeUseCase,
	) {}

	@ApiOperation({ summary: 'Login con email y contraseña' })
	@SwaggerApiResponse({ status: 201, description: 'Login exitoso, cookies seteadas' })
	@SwaggerApiResponse({ status: 401, description: 'Credenciales inválidas' })
	@ApiBody({ type: AuthPayloadDto })
	@Post('login')
	@UseGuards(LocalGuard)
	async login(@Req() req, @Res({ passthrough: true }) res: Response): Promise<ApiResponse<null>> {
		const tokens = await this.authService.generateToken(req.user);
		this.setAuthCookies(res, tokens);
		return new ApiResponse(null, 'Login exitoso', HttpStatus.CREATED);
	}

	@ApiSecurity('access_token')
	@ApiOperation({ summary: 'Obtiene los datos del usuario autenticado' })
	@SwaggerApiResponse({ status: 200, description: 'Datos del usuario' })
	@SwaggerApiResponse({ status: 401, description: 'No autenticado' })
	@Get('profile')
	@UseGuards(JwtGuard)
	async profile(@Req() req: Request) {
		return req.user;
	}

	@ApiOperation({ summary: 'Redirige a Google para iniciar sesión' })
	@SwaggerApiResponse({ status: 302, description: 'Redirección a Google OAuth2' })
	@Get('google')
	@UseGuards(GoogleOAuthGuard)
	async googleAuth() {}

	@ApiOperation({ summary: 'Redirige a Microsoft para iniciar sesión' })
	@SwaggerApiResponse({ status: 302, description: 'Redirección a Microsoft OAuth2' })
	@Get('microsoft')
	@UseGuards(MicrosoftOauthGuard)
	async microsoftAuth() {}

	@ApiOperation({ summary: 'Redirección de Google (callback)' })
	@SwaggerApiResponse({
		status: 302,
		description: 'Redirige al frontend con sesión iniciada',
	})
	@Get('google-redirect')
	@UseGuards(GoogleOAuthGuard)
	async googleRedirect(@Req() req: Request, @Res() res: Response) {
		return this.handleOAuthRedirect(req, res);
	}

	@ApiOperation({ summary: 'Redirección de Microsoft (callback)' })
	@SwaggerApiResponse({
		status: 302,
		description: 'Redirige al frontend con sesión iniciada',
	})
	@Get('microsoft-redirect')
	@UseGuards(MicrosoftOauthGuard)
	async microsoftRedirect(@Req() req: Request, @Res() res: Response) {
		return this.handleOAuthRedirect(req, res);
	}

	private async handleOAuthRedirect(@Req() req, @Res() res: Response) {
		const frontendBaseUrl = this.configService.getOrThrow<string>('frontend.url');

		try {
			const tokens = await this.authService.loginWithOauthProvider(req.user);
			this.setAuthCookies(res, tokens);
			return res.redirect(`${frontendBaseUrl}/dashboard`);
		} catch (error) {
			if (error instanceof UserNotRegisteredException) {
				return res.redirect(`${frontendBaseUrl}/auth/login?error=user_not_registered`);
			}
			if (error instanceof UnauthorizedException) {
				return res.redirect(`${frontendBaseUrl}/auth/login?error=unauthorized`);
			}
			return res.redirect(`${frontendBaseUrl}/auth/login?error=auth_failed`);
		}
	}

	@ApiOperation({ summary: 'Refrescar token de acceso' })
	@SwaggerApiResponse({
		status: 201,
		description: 'Token renovado exitosamente. Se setean nuevas cookies.',
	})
	@SwaggerApiResponse({ status: 401, description: 'Refresh token inválido o ausente' })
	@ApiSecurity('access_token')
	@Post('refresh')
	async refresh(@Req() req, @Res({ passthrough: true }) res: Response): Promise<ApiResponse<null>> {
		const tokens = await this.authService.refreshToken(req.cookies?.refresh_token);
		this.setAuthCookies(res, tokens);
		return new ApiResponse(null, 'Token renovado exitosamente', HttpStatus.CREATED);
	}

	@ApiOperation({ summary: 'Cerrar sesión del usuario' })
	@SwaggerApiResponse({
		status: 201,
		description: 'Cookies eliminadas. Logout exitoso.',
	})
	@Post('logout')
	async logout(@Res({ passthrough: true }) res: Response): Promise<ApiResponse<null>> {
		res.clearCookie('access_token');
		res.clearCookie('refresh_token');
		return new ApiResponse(null, 'Logout exitoso', HttpStatus.CREATED);
	}

	@ApiOperation({ summary: 'Verificar si la sesión del usuario está activa' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Sesión activa. Usuario autenticado.',
	})
	@SwaggerApiResponse({
		status: 401,
		description: 'No autenticado. Sesión inválida o expirada.',
	})
	@ApiSecurity('access_token')
	@Get('session')
	@UseGuards(JwtGuard)
	checkSession(@Req() req: RequestWithUser) {
		return {
			isAuthenticated: true,
			message: 'Sesión activa',
		};
	}

	private setAuthCookies(res: Response, tokens: { access_token: string; refresh_token: string }) {
		res.cookie('access_token', tokens.access_token, {
			httpOnly: true,
			secure: false, // cambiar a true en producción
			sameSite: 'lax',
			maxAge: 1000 * 60 * 30, // 30 minutos
		});

		res.cookie('refresh_token', tokens.refresh_token, {
			httpOnly: true,
			secure: false,
			sameSite: 'lax',
			maxAge: 1000 * 60 * 60 * 24 * 7, // 7 días
		});
	}

	@Post('request-password-reset')
	@ApiOperation({ summary: 'Solicitar código para restablecer contraseña' })
	@ApiBody({ type: RequestResetPasswordDto })
	async requestReset(@Body() dto: RequestResetPasswordDto): Promise<ApiResponse<null>> {
		await this.requestResetUseCase.execute(dto.email);
		return new ApiResponse(
			null,
			'Si el correo está registrado, se ha enviado un código para restablecer la contraseña',
			HttpStatus.OK,
		);
	}

	@Post('verify-reset-code')
	@ApiOperation({ summary: 'Verificar código de recuperación de contraseña' })
	@ApiBody({ type: VerifyResetCodeDto })
	async verifyCode(
		@Body() dto: VerifyResetCodeDto,
		@Res({ passthrough: true }) res: Response,
	): Promise<ApiResponse<null>> {
		const token = await this.verifyResetCodeUseCase.execute(dto.email, dto.code);

		// Seteamos cookie temporal
		res.cookie('reset_token', token, {
			httpOnly: true,
			secure: false, // true en producción
			sameSite: 'lax',
			maxAge: 10 * 60 * 1000, // 10 minutos
		});

		return new ApiResponse(null, 'Código válido, token emitido', HttpStatus.OK);
	}

	@UseGuards(ResetTokenGuard)
	@Post('reset-password')
	async resetPassword(
		@Req() req: RequestWithUser,
		@Res({ passthrough: true }) res: Response,
		@Body() dto: NewPasswordDto,
	): Promise<ApiResponse<null>> {
		await this.resetPasswordUseCase.execute(req.user.sub, dto.newPassword);
		res.clearCookie('reset_token');
		return new ApiResponse(null, 'Contraseña restablecida correctamente');
	}

	@UseGuards(JwtGuard)
	@Post('change-password')
	@ApiOperation({ summary: 'Cambiar la contraseña del usuario autenticado' })
	@ApiBody({ type: ChangePasswordDto })
	@SwaggerApiResponse({ status: 200, description: 'Contraseña actualizada correctamente' })
	@SwaggerApiResponse({ status: 400, description: 'Contraseña actual incorrecta o validación fallida' })
	@SwaggerApiResponse({ status: 401, description: 'No autenticado' })
	async changePassword(@Req() req: RequestWithUser, @Body() dto: ChangePasswordDto): Promise<ApiResponse<null>> {
		await this.authService.changePassword(req.user.sub, dto.currentPassword, dto.newPassword);
		return new ApiResponse(null, 'Contraseña actualizada correctamente', HttpStatus.OK);
	}
}
