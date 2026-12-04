import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from 'src/modules/users/domain/user.entity';

@Injectable()
export class UserSeeder {
  private readonly logger = new Logger(UserSeeder.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async run() {
    this.logger.warn('Eliminando todos los usuarios existentes...');
    await this.userRepository.clear(); // Borra todos los registros

    this.logger.log('Creando usuarios de prueba...');

    const now = new Date();

    const users = [
      this.userRepository.create({
        id: '665f0000-0000-0000-0000-000000000001', // UUID manual opcional, si el campo lo permite
        firstName: 'Andrea',
        lastName: 'Rivera',
        email: 'admin@uv.edu.bo',
        photoUrl: 'https://example.com/andrea.jpg',
        ci: '1000001',
        cu: '45-0001',
        birthDate: new Date('1990-01-01'),
        password: await bcrypt.hash('admin123', 10),
        roles: ['admin', 'teacher', 'student'],
        phone: '71234567',
        city: 'Sucre',
        country: 'Bolivia',
        isActive: true,
        createdAt: now,
        updatedAt: now,
      }),
      this.userRepository.create({
        id: '665f0000-0000-0000-0000-000000000002',
        firstName: 'Carlos',
        lastName: 'Gutiérrez',
        email: 'docente@uv.edu.bo',
        photoUrl: 'https://example.com/carlos.jpg',
        ci: '1000002',
        cu: '45-0002',
        birthDate: new Date('1988-05-10'),
        password: await bcrypt.hash('docente123', 10),
        roles: ['admin', 'teacher', 'student'],
        phone: '78901234',
        city: 'La Paz',
        country: 'Bolivia',
        isActive: true,
        createdAt: now,
        updatedAt: now,
      }),
    ];

    await this.userRepository.save(users);
    this.logger.log('Usuarios insertados correctamente.');
  }
}
