import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthTokens } from '../../domain/auth-tokens.model';
import { User } from 'src/modules/users/domain/user.entity';

@Injectable()
export class GenerateTokenUseCase {
    constructor(private readonly jwtService: JwtService) { }

    async execute(user: User): Promise<AuthTokens> {
        const payload = {
            sub: user.id,
            email: user.email,
            carnet_de_identidad: user.ci,
            nombre_completo: user.fullName,
            roles: user.roles,
            fecha_de_nacimiento: user.dob,
        };

        const access_token = this.jwtService.sign(payload);

        const refresh_token = this.jwtService.sign(payload, {
            secret: process.env.JWT_REFRESH_SECRET,
            expiresIn: process.env.JWT_REFRESH_EXPIRES_IN,
        });

        return { access_token: access_token, refresh_token: refresh_token };
    }
}
