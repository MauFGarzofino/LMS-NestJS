import { Injectable, UnauthorizedException } from '@nestjs/common';
import { FirebaseService } from '../../infrastructure/firebase/firebase.service';
import { UsersService } from 'src/modules/users/application/users.service';
import { GenerateTokenUseCase } from './generate-token.use-case';
import { AuthTokens } from '../../domain/auth-tokens.model';

@Injectable()
export class ValidateFirebaseUserUseCase {
  constructor(
    private readonly firebaseService: FirebaseService,
    private readonly usersService: UsersService,
    private readonly generateTokenUseCase: GenerateTokenUseCase
  ) { }

  async execute(idToken: string): Promise<AuthTokens> {
    let decodedToken;

    try {
      decodedToken = await this.firebaseService.auth.verifyIdToken(idToken);
    } catch (err) {
      throw new UnauthorizedException('Token de Firebase inválido');
    }

    const email = decodedToken.email;
    if (!email) {
      throw new UnauthorizedException('Token sin email');
    }

    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Usuario no registrado');
    }

    return this.generateTokenUseCase.execute(user);
  }
}
