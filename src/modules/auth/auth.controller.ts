import { Controller, Post, UseGuards, Get, Req, Body, Res } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LocalGuard } from "./guards/local.guard";
import { Request } from "express";
import { JwtGuard } from "./guards/jwt.guard";
import { FirebaseLoginDto } from "./dto/firebase-login";
import { GoogleOAuthGuard } from "./guards/google-oauth.guard";
import { Response } from 'express';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('login')
    @UseGuards(LocalGuard)
    async login(@Req() req, @Res({ passthrough: true }) res: Response) {
        const token = await this.authService.generateToken(req.user);

        res.cookie('access_token', token.access_token, {
            httpOnly: true, // Protege contra ataques XSS
            secure: false,  // En producción debe ser true (solo HTTPS)
            sameSite: 'strict', //  Protege contra CSRF
            maxAge: 1000 * 60 * 60 * 24, // 1 día
        });

        return { message: 'Login exitoso' };
    }

    @Post('social')
    async loginWithFirebase(@Body() body: FirebaseLoginDto) {
        return this.authService.validateFirebaseUser(body.idToken);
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
    async googleAuthRedirect(@Req() req, @Res({ passthrough: true }) res: Response) {
        const token = await this.authService.loginWithGoogle(req.user);

        res.cookie('access_token', token.access_token, {
            httpOnly: true,
            secure: false, // cambiar a true en producción
            sameSite: 'strict', // Protege contra CSRF
            maxAge: 1000 * 60 * 60 * 24, // 1 día
        });

        console.log('🍪 Cookies en la solicitud:', req.cookies);

        return { message: 'Login exitoso' };
    }
}