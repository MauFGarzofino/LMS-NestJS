import { ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TokenExpiredError } from 'jsonwebtoken';
import { UsersService } from 'src/modules/users/application/services/users.service';

@Injectable()
export class JwtGuard extends AuthGuard('jwt') {
    constructor(private readonly userService: UsersService) {
        super();
    }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();

        // Ejecutar la validación del token
        const isAuthorized = await super.canActivate(context);
        if (!isAuthorized) {
            return false;
        }

        // Validamos si el usuario aún existe en la base de datos
        const user = request.user;
        if (!user) {
            throw new UnauthorizedException('Usuario no encontrado o ha sido eliminado');
        }

        request.user = await this.userService.findOne(user.sub);

        return true;
    }

    handleRequest(err, user, info, context: ExecutionContext) {
        if (err || !user) {

            if (info instanceof TokenExpiredError) {
                throw new UnauthorizedException('Tu sesión ha expirado. Inicia sesión nuevamente.');
            }

            throw new UnauthorizedException('No autorizado o token inválido.');
        }
        return user;
    }
}
