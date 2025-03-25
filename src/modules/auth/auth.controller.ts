import { Controller, Post, UseGuards, Get, Req } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LocalGuard } from "./guards/local.guard";
import { Request } from "express";
import { JwtGuard } from "./guards/jwt.guard";

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('login')
    @UseGuards(LocalGuard)
    async login(@Req() req) {
        console.log('Usuario autenticado:', req.user);
        return this.authService.generateToken(req.user);
    }

    @Get('profile')
    @UseGuards(JwtGuard)
    async profile(@Req() req: Request) {
        console.log("Auth Controller - Profile")
        return req.user;
    }
}