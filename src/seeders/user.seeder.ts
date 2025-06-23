import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { UserDocument } from 'src/modules/users/infrastructure/schemas/User.schema';
import * as bcrypt from 'bcrypt';
import { User } from 'src/modules/users/domain/user.entity';

@Injectable()
export class UserSeeder {
	private readonly logger = new Logger(UserSeeder.name);

	constructor(@InjectModel(User.name) private readonly userModel: Model<UserDocument>) {}

	async run() {
		this.logger.warn('Eliminando todos los usuarios existentes...');
		await this.userModel.deleteMany({});

		this.logger.log('Generando ObjectIds y creando usuarios de prueba...');

		const now = new Date();

		const adminId = new Types.ObjectId('665f00000000000000000001');
		const docenteId = new Types.ObjectId('665f00000000000000000002');

		const users = [
			{
				_id: adminId,
				firstName: 'Andrea',
				lastName: 'Rivera',
				email: 'admin@uv.edu.bo',
				photoUrl: 'https://example.com/andrea.jpg',
				ci: '1000001',
				cu: '45-0001',
				birthDate: '1990-01-01',
				password: await bcrypt.hash('admin123', 10),
				roles: ['admin', 'teacher', 'student'],
				phone: '71234567',
				city: 'Sucre',
				country: 'Bolivia',
				isActive: true,
				createdAt: now,
				updatedAt: now,
			},
			{
				_id: docenteId,
				firstName: 'Carlos',
				lastName: 'Gutiérrez',
				email: 'docente@uv.edu.bo',
				photoUrl: 'https://example.com/carlos.jpg',
				ci: '1000002',
				cu: '45-0002',
				birthDate: '1988-05-10',
				password: await bcrypt.hash('docente123', 10),
				roles: ['admin', 'teacher', 'student'],
				phone: '78901234',
				city: 'La Paz',
				country: 'Bolivia',
				isActive: true,
				createdAt: now,
				updatedAt: now,
			},
		];

		await this.userModel.insertMany(users);
		this.logger.log('Usuarios insertados correctamente.');
	}
}
