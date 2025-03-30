import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthTokens } from '../../domain/auth-tokens.model';
import { UsersService } from 'src/modules/users/application/users.service';
import { GenerateTokenUseCase } from './generate-token.use-case';
import { User } from 'src/modules/users/domain/user.entity';

@Injectable()
export class RefreshTokenUseCase {
  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
    private readonly generateTokenUseCase: GenerateTokenUseCase
  ) { }

  async execute(refreshToken: string): Promise<AuthTokens> {
    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token no encontrado');
    }

    let payload: any;
    try {
      payload = this.jwtService.verify(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET,
      });
    } catch (error) {
      throw new UnauthorizedException('Refresh token inválido o expirado');
    }

    const user: User = await this.usersService.findOne(payload.sub);
    if (!user) {
      throw new UnauthorizedException('Usuario no encontrado o eliminado');
    }

    return this.generateTokenUseCase.execute(user);
  }
}
