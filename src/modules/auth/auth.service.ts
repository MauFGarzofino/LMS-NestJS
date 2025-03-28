import { Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { UserRepository, USERS_REPOSITORY } from "../users/domain/user-repository";
import * as bcrypt from "bcrypt";
import { FirebaseService } from "../firebase/firebase.service";
import { User } from "../users/domain/user.entity";
import { UsersService } from "../users/application/services/users.service";

@Injectable()
export class AuthService {

    constructor(private jwtService: JwtService,
        @Inject(USERS_REPOSITORY)
        private userRepository: UserRepository,
        private userService: UsersService,
        private firebase: FirebaseService) { }

    // Verifica las credenciales del usuario usando LocalStrategy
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

    async validateFirebaseUser(idToken: string) {
        let decodedToken;

        try {
            decodedToken = await this.firebase.auth.verifyIdToken(idToken);
        } catch (err) {
            console.log(` Error : ${err.message}`);
            throw new UnauthorizedException('Token de Firebase inválido');
        }

        const email = decodedToken.email;

        if (!email) {
            throw new UnauthorizedException('Token sin email');
        }

        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            throw new UnauthorizedException('Usuario no registrado');
        }

        return this.generateToken(user);
    }

    async loginWithGoogle(googleUser: any) {
        const email = googleUser.email;

        if (!email) {
            throw new UnauthorizedException('No se encontró un email en el perfil de Google');
        }

        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            throw new UnauthorizedException('Usuario no registrado');
        }

        return this.generateToken(user);
    }

    // Genera un token JWT después de que el usuario es autenticado
    async generateToken(user: User) {
        const payload = {
            sub: user.id,
            email: user.email,
            carnet_de_identidad: user.ci,
            nombre_completo: user.fullName,
            roles: user.roles,
            fecha_de_nacimiento: user.dob,
        };

        const token = this.jwtService.sign(payload);
        const refresh_token = this.jwtService.sign(payload, {
            secret: process.env.JWT_REFRESH_SECRET, // Usamos un secreto diferente para mayor seguridad
            expiresIn: process.env.JWT_REFRESH_EXPIRES_IN,
        });

        return { access_token: token, refresh_token: refresh_token };
    }

    async refreshToken(refreshToken: string) {
        if (!refreshToken) {
            throw new UnauthorizedException('Refresh token no encontrado');
        }

        // Verificamos que el refresh token sea válido
        const payload = this.verifyRefreshToken(refreshToken);

        // Buscamos al usuario en la base de datos
        const user = await this.userService.findOne(payload.sub);
        if (!user) {
            throw new UnauthorizedException('Usuario no encontrado o eliminado');
        }

        // Generamos nuevos tokens
        return this.generateToken(user);
    }


    verifyRefreshToken(token: string) {
        try {
            return this.jwtService.verify(token, { secret: process.env.JWT_REFRESH_SECRET });
        } catch (error) {
            throw new UnauthorizedException('Refresh token inválido o expirado');
        }
    }
}