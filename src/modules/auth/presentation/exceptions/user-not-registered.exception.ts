import { UnauthorizedException } from '@nestjs/common';

export class UserNotRegisteredException extends UnauthorizedException {
  constructor() {
    super('Usuario no registrado');
  }
}