import { Controller, Post, UseGuards, Get, Req, Body, Res, UnauthorizedException } from "@nestjs/common";
import { AuthService } from "../../application/auth.service";
import { LocalGuard } from "../../infrastructure/guards/local.guard";
import { Request } from "express";
import { JwtGuard } from "../../infrastructure/guards/jwt.guard";
import { FirebaseLoginDto } from "../dto/firebase-login";
import { GoogleOAuthGuard } from "../../infrastructure/guards/google-oauth.guard";
import { Response } from 'express';
import { UserNotRegisteredException } from "../exceptions/user-not-registered.exception";
import { MicrosoftOauthGuard } from "../../infrastructure/guards/microsoft-oauth.guad";

@Controller('auth')
export class AuthController {
    constructor
        (
            private readonly authService: AuthService,
        ) { }

    @Post('login')
    @UseGuards(LocalGuard)
    async login(@Req() req, @Res({ passthrough: true }) res: Response) {
        const tokens = await this.authService.generateToken(req.user);
        this.setAuthCookies(res, tokens);
        return { message: 'Login exitoso' };
    }

    @Post('social')
    async loginWithFirebase(@Body() body: FirebaseLoginDto, @Res({ passthrough: true }) res: Response) {
        const tokens = await this.authService.validateFirebaseUser(body.idToken);
        this.setAuthCookies(res, tokens);

        return { message: 'Login exitoso con Firebase' };
    }

    @Get('profile')
    @UseGuards(JwtGuard)
    async profile(@Req() req: Request) {
        return req.user;
    }

    @Get('google')
    @UseGuards(GoogleOAuthGuard)
    async googleAuth() { }

    @Get('microsoft')
    @UseGuards(MicrosoftOauthGuard)
    async microsoftAuth() { }

    @Get('google-redirect')
    @UseGuards(GoogleOAuthGuard)
    async googleRedirect(@Req() req: Request, @Res() res: Response) {
        return this.handleOAuthRedirect(req, res);
    }

    @Get('microsoft-redirect')
    @UseGuards(MicrosoftOauthGuard)
    async microsoftRedirect(@Req() req: Request, @Res() res: Response) {
        return this.handleOAuthRedirect(req, res);
    }

    private async handleOAuthRedirect(@Req() req, @Res() res: Response) {
        try {
            const tokens = await this.authService.loginWithOauthProvider(req.user);
            this.setAuthCookies(res, tokens);
            return res.redirect('http://localhost:4200/profile'); // Redirige a perfil tras login exitoso (pendiente a definir)
        } catch (error) {
            // Manejo de redirecciones para errores específicos (frontend debe gestionar los query params)
            if (error instanceof UserNotRegisteredException) {
                return res.redirect('http://localhost:4200/welcome?error=user_not_registered'); // Usuario no registrado
            }
            if (error instanceof UnauthorizedException) {
                return res.redirect('http://localhost:4200/welcome?error=unauthorized'); // Acceso denegado
            }
            return res.redirect('http://localhost:4200/welcome?error=auth_failed'); // Error genérico
        }
    }

    // Refrescar token
    @Post('refresh')
    async refresh(@Req() req, @Res({ passthrough: true }) res: Response) {
        const tokens = await this.authService.refreshToken(req.cookies?.refresh_token);
        this.setAuthCookies(res, tokens);
        return { message: 'Token renovado exitosamente' };
    }

    @Post('logout')
    async logout(@Res({ passthrough: true }) res: Response) {
        res.clearCookie('access_token');
        res.clearCookie('refresh_token');
        return { message: 'Logout exitoso' };
    }

    private setAuthCookies(res: Response, tokens: { access_token: string, refresh_token: string }) {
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