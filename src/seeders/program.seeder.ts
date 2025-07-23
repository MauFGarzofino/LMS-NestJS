// import { Injectable, Logger } from '@nestjs/common';
// import { InjectModel } from '@nestjs/mongoose';
// import { Model, Types } from 'mongoose';
// import { Program } from 'src/modules/courses/domain/entities/program.entity';
// import { ProgramDocument } from 'src/modules/courses/infrastructure/schemas/program.schema';
// import { SEED_IDS } from './seed-ids';

// @Injectable()
// export class ProgramSeeder {
// 	private readonly logger = new Logger(ProgramSeeder.name);

// 	constructor(
// 		@InjectModel(Program.name)
// 		private readonly programModel: Model<ProgramDocument>,
// 	) {}

// 	async run() {
// 		this.logger.warn('Eliminando programas existentes...');
// 		await this.programModel.deleteMany({});

// 		const now = new Date();
// 		const programId = new Types.ObjectId(SEED_IDS.programTICId);
// 		const facultyId = new Types.ObjectId(SEED_IDS.facultyFCTId);

// 		const programs = [
// 			{
// 				_id: programId,
// 				facultyId,
// 				name: 'Ingeniería en Tecnología de la Información',
// 				acronym: 'tic',
// 				description: 'Formación en gestión y desarrollo de tecnologías de la información.',
// 				image: 'https://example.com/images/tic.png',
// 				isActive: true,
// 				programType: 'pregrado',
// 				studyModality: 'semestral',
// 				createdAt: now,
// 				updatedAt: now,
// 			},
// 		];

// 		await this.programModel.insertMany(programs);
// 		this.logger.log('Programas insertados correctamente.');
// 	}
// }
