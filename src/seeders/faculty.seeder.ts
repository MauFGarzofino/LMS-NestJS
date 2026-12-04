// import { Injectable, Logger } from '@nestjs/common';
// import { InjectModel } from '@nestjs/mongoose';
// import { Model, Types } from 'mongoose';
// import { Faculty } from 'src/modules/courses/domain/entities/faculty.entity';
// import { FacultyDocument } from 'src/modules/courses/infrastructure/schemas/faculty.schema';

// @Injectable()
// export class FacultySeeder {
// 	private readonly logger = new Logger(FacultySeeder.name);

// 	constructor(@InjectModel(Faculty.name) private readonly facultyModel: Model<FacultyDocument>) {}

// 	async run() {
// 		this.logger.warn('Eliminando facultades existentes...');
// 		await this.facultyModel.deleteMany({});

// 		this.logger.log('Insertando facultades de prueba...');

// 		const now = new Date();
// 		const facultadId = new Types.ObjectId('665f00000000000000000011');

// 		const facultades = [
// 			{
// 				_id: facultadId,
// 				name: 'Facultad de Ciencias y Tecnología',
// 				shortName: 'FCT',
// 				shieldUrl: 'https://example.com/escudo.png',
// 				isActive: true,
// 				createdAt: now,
// 				updatedAt: now,
// 			},
// 		];

// 		await this.facultyModel.insertMany(facultades);
// 		this.logger.log('Facultades insertadas correctamente.');
// 	}
// }
