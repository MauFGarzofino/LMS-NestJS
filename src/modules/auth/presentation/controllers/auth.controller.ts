import {
	Controller,
	Post,
	UseGuards,
	Get,
	Req,
	Res,
	UnauthorizedException,
} from '@nestjs/common';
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
import {
	ApiBody,
	ApiOperation,
	ApiResponse,
	ApiSecurity,
} from '@nestjs/swagger';
import { AuthPayloadDto } from '../dto/auth.dto';

@Controller('auth')
export class AuthController {
	constructor(
		private readonly authService: AuthService,
		private readonly configService: ConfigService,
	) {}

	@ApiOperation({ summary: 'Login con email y contraseña' })
	@ApiResponse({ status: 201, description: 'Login exitoso, cookies seteadas' })
	@ApiResponse({ status: 401, description: 'Credenciales inválidas' })
	@ApiBody({ type: AuthPayloadDto })
	@Post('login')
	@UseGuards(LocalGuard)
	async login(@Req() req, @Res({ passthrough: true }) res: Response) {
		const tokens = await this.authService.generateToken(req.user);
		this.setAuthCookies(res, tokens);
		return { message: 'Login exitoso' };
	}

	@ApiSecurity('access_token')
	@ApiOperation({ summary: 'Obtiene los datos del usuario autenticado' })
	@ApiResponse({ status: 200, description: 'Datos del usuario' })
	@ApiResponse({ status: 401, description: 'No autenticado' })
	@Get('profile')
	@UseGuards(JwtGuard)
	async profile(@Req() req: Request) {
		return req.user;
	}

	@ApiOperation({ summary: 'Redirige a Google para iniciar sesión' })
	@ApiResponse({ status: 302, description: 'Redirección a Google OAuth2' })
	@Get('google')
	@UseGuards(GoogleOAuthGuard)
	async googleAuth() {}

	@ApiOperation({ summary: 'Redirige a Microsoft para iniciar sesión' })
	@ApiResponse({ status: 302, description: 'Redirección a Microsoft OAuth2' })
	@Get('microsoft')
	@UseGuards(MicrosoftOauthGuard)
	async microsoftAuth() {}

	@ApiOperation({ summary: 'Redirección de Google (callback)' })
	@ApiResponse({
		status: 302,
		description: 'Redirige al frontend con sesión iniciada',
	})
	@Get('google-redirect')
	@UseGuards(GoogleOAuthGuard)
	async googleRedirect(@Req() req: Request, @Res() res: Response) {
		return this.handleOAuthRedirect(req, res);
	}

	@ApiOperation({ summary: 'Redirección de Microsoft (callback)' })
	@ApiResponse({
		status: 302,
		description: 'Redirige al frontend con sesión iniciada',
	})
	@Get('microsoft-redirect')
	@UseGuards(MicrosoftOauthGuard)
	async microsoftRedirect(@Req() req: Request, @Res() res: Response) {
		return this.handleOAuthRedirect(req, res);
	}

	private async handleOAuthRedirect(@Req() req, @Res() res: Response) {
		const frontendBaseUrl =
			this.configService.getOrThrow<string>('frontend.url');

		try {
			const tokens = await this.authService.loginWithOauthProvider(req.user);
			this.setAuthCookies(res, tokens);
			return res.redirect(`${frontendBaseUrl}/dashboard`);
		} catch (error) {
			if (error instanceof UserNotRegisteredException) {
				return res.redirect(
					`${frontendBaseUrl}/auth/login?error=user_not_registered`,
				);
			}
			if (error instanceof UnauthorizedException) {
				return res.redirect(`${frontendBaseUrl}/auth/login?error=unauthorized`);
			}
			return res.redirect(`${frontendBaseUrl}/auth/login?error=auth_failed`);
		}
	}

	@ApiOperation({ summary: 'Refrescar token de acceso' })
	@ApiResponse({
		status: 201,
		description: 'Token renovado exitosamente. Se setean nuevas cookies.',
	})
	@ApiResponse({ status: 401, description: 'Refresh token inválido o ausente' })
	@ApiSecurity('access_token')
	@Post('refresh')
	async refresh(@Req() req, @Res({ passthrough: true }) res: Response) {
		const tokens = await this.authService.refreshToken(
			req.cookies?.refresh_token,
		);
		this.setAuthCookies(res, tokens);
		return { message: 'Token renovado exitosamente' };
	}

	@ApiOperation({ summary: 'Cerrar sesión del usuario' })
	@ApiResponse({
		status: 201,
		description: 'Cookies eliminadas. Logout exitoso.',
	})
	@Post('logout')
	async logout(@Res({ passthrough: true }) res: Response) {
		res.clearCookie('access_token');
		res.clearCookie('refresh_token');
		return { message: 'Logout exitoso' };
	}

	@ApiOperation({ summary: 'Verificar si la sesión del usuario está activa' })
	@ApiResponse({
		status: 200,
		description: 'Sesión activa. Usuario autenticado.',
	})
	@ApiResponse({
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

	private setAuthCookies(
		res: Response,
		tokens: { access_token: string; refresh_token: string },
	) {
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
}
