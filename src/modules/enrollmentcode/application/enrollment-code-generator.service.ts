import { Injectable } from '@nestjs/common';

@Injectable()
export class EnrollmentCodeGeneratorService {
  generate(length = 8): string {
    const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    return Array.from(
      { length },
      () => charset[Math.floor(Math.random() * charset.length)],
    ).join('');
  }
}
