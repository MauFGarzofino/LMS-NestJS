import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/modules/users/application/users.service';
import { GenerateTokenUseCase } from './generate-token.use-case';
import { AuthTokens } from '../../domain/auth-tokens.model';
import { UserNotRegisteredException } from '../../presentation/exceptions/user-not-registered.exception';
import { User } from 'src/modules/users/domain/user.entity';

@Injectable()
export class LoginWithOAuthProviderUseCase {
  constructor(
    private readonly usersService: UsersService,
    private readonly generateTokenUseCase: GenerateTokenUseCase
  ) {}

  async execute(profile: Partial<User>): Promise<AuthTokens> {
    const email = profile?.email;

    if (!email) {
      throw new UnauthorizedException(`No se encontró un email en el perfil recibido`);
    }

    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UserNotRegisteredException();
    }

    if (user.isActive !== true) {
      throw new UnauthorizedException('Usuario inactivo');
    }

    return this.generateTokenUseCase.execute(user);
  }
}