import { Controller, Post, UseGuards, Get, Req, Body, Res, UnauthorizedException } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LocalGuard } from "./guards/local.guard";
import { Request } from "express";
import { JwtGuard } from "./guards/jwt.guard";
import { FirebaseLoginDto } from "./dto/firebase-login";
import { GoogleOAuthGuard } from "./guards/google-oauth.guard";
import { Response } from 'express';
import { UsersService } from "../users/application/services/users.service";

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService, private readonly userService: UsersService) { }

    @Post('login')
    @UseGuards(LocalGuard)
    async login(@Req() req, @Res({ passthrough: true }) res: Response) {
        console.log('login', req.user);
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
    async googleAuth() {
    }

    @Get('google-redirect')
    @UseGuards(GoogleOAuthGuard)
    async googleAuthRedirect(@Req() req, @Res() res: Response) {
        const tokens = await this.authService.loginWithGoogle(req.user);

        this.setAuthCookies(res, tokens);

        // Redirigir al frontend
        return res.redirect('http://localhost:4200/profile');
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