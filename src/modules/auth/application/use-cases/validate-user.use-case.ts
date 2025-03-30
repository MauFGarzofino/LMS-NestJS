import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UsersService } from 'src/modules/users/application/users.service';
import { User } from 'src/modules/users/domain/user.entity';

@Injectable()
export class ValidateUserUseCase {
  constructor(private readonly usersService: UsersService) {}

  async execute(email: string, password: string): Promise<Partial<User>> {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Usuario no encontrado');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const { password: _, ...result } = user;
    return result;
  }
}
