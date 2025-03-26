import { Controller, Post, UseGuards, Get, Req, Body } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LocalGuard } from "./guards/local.guard";
import { Request } from "express";
import { JwtGuard } from "./guards/jwt.guard";
import { FirebaseLoginDto } from "./dto/firebase-login";

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('login')
    @UseGuards(LocalGuard)
    async login(@Req() req) {
        return this.authService.generateToken(req.user);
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
}