import { Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { UserRepository, USERS_REPOSITORY } from "../users/domain/user-repository";
import * as bcrypt from "bcrypt";

@Injectable()
export class AuthService {

    constructor(private jwtService: JwtService,
        @Inject(USERS_REPOSITORY)
        private userRepository: UserRepository) { }

    /**
    * Verifica las credenciales del usuario usando LocalStrategy
    */
    async validateUser(email: string, password: string): Promise<any> {
        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            throw new UnauthorizedException('Usuario no encontrado');
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const { password: _, ...result } = user;

        return result;
    }

    /**
    * Genera un token JWT después de que el usuario es autenticado en LocalGuard
    */
    async generateToken(user: any) {
        const payload = {
            sub: user.id,
            email: user.email,
            ci: user.ci,
            firstName: user.firstName,
            lastName: user.lastName,
            roles: user.roles
        };

        const token = this.jwtService.sign(payload);
        return { access_token: token };
    }
}