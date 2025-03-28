import { Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { UserRepository, USERS_REPOSITORY } from "../users/domain/user-repository";
import * as bcrypt from "bcrypt";
import { FirebaseService } from "../firebase/firebase.service";
import { User } from "../users/domain/user.entity";

@Injectable()
export class AuthService {

    constructor(private jwtService: JwtService,
        @Inject(USERS_REPOSITORY)
        private userRepository: UserRepository,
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
        return { access_token: token };
    }
}