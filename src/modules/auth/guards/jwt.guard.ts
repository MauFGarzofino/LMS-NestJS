import { ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TokenExpiredError } from 'jsonwebtoken'; // Importa el error específico

@Injectable()
export class JwtGuard extends AuthGuard('jwt') {
    handleRequest(err, user, info, context: ExecutionContext) {
        if (err || !user) {
            console.error('⚠️ Error en JwtGuard:', err?.message || info?.message);

            // Manejo de error si el token ha expirado
            if (info instanceof TokenExpiredError) {
                throw new UnauthorizedException('Tu sesión ha expirado. Inicia sesión nuevamente.');
            }

            throw new UnauthorizedException('No autorizado o token inválido.');
        }
        return user;
    }
}
