// import { Injectable, Logger } from '@nestjs/common';
// import { InjectModel } from '@nestjs/mongoose';
// import { Model, Types } from 'mongoose';
// import { Course } from 'src/modules/courses/domain/entities/course.entity';
// import { EnrollmentCode } from 'src/modules/courses/domain/entities/enrollment-code.entity';
// import { CourseDocument } from 'src/modules/courses/infrastructure/schemas/course.schema';
// import { EnrollmentCodeDocument } from 'src/modules/courses/infrastructure/schemas/enrollment-code.schema';
// import { SEED_IDS } from './seed-ids';

// @Injectable()
// export class CourseSeeder {
// 	private readonly logger = new Logger(CourseSeeder.name);

// 	constructor(
// 		@InjectModel(Course.name) private readonly courseModel: Model<CourseDocument>,
// 		@InjectModel(EnrollmentCode.name) private readonly codeModel: Model<EnrollmentCodeDocument>,
// 	) {}

// 	async run() {
// 		// Limpieza previa
// 		await this.courseModel.deleteMany({});
// 		await this.codeModel.deleteMany({});

// 		const programId = new Types.ObjectId(SEED_IDS.programTICId);
// 		const teacherId = new Types.ObjectId(SEED_IDS.docenteUserId);

// 		const courseSeeds = [
// 			{
// 				_id: new Types.ObjectId(SEED_IDS.courseAlgebraId),
// 				name: 'Álgebra Lineal',
// 				slug: 'algebra-lineal',
// 				description: 'Fundamentos de matrices, vectores y espacios vectoriales',
// 				image: 'https://ejemplo.com/algebra-lineal.jpg',
// 				academicLevel: 1,
// 				academicPeriod: '2025-I',
// 				programId,
// 				teacherId,
// 				enrollmentCodeId: new Types.ObjectId(SEED_IDS.enrollmentAlgebraId),
// 			},
// 			{
// 				_id: new Types.ObjectId(SEED_IDS.courseQuimicaId),
// 				name: 'Química General',
// 				slug: 'quimica-general',
// 				description: 'Principios fundamentales de la química',
// 				image: 'https://ejemplo.com/quimica-general.jpg',
// 				academicLevel: 2,
// 				academicPeriod: '2025-II',
// 				programId,
// 				teacherId,
// 				enrollmentCodeId: new Types.ObjectId(SEED_IDS.enrollmentQuimicaId),
// 			},
// 			{
// 				_id: new Types.ObjectId(SEED_IDS.courseEcuacionesId),
// 				name: 'Ecuaciones Diferenciales',
// 				slug: 'ecuaciones-diferenciales',
// 				description: 'Métodos para resolver ecuaciones diferenciales ordinarias',
// 				image: 'https://ejemplo.com/ecuaciones-diferenciales.jpg',
// 				academicLevel: 3,
// 				academicPeriod: '2026-I',
// 				programId,
// 				teacherId,
// 				enrollmentCodeId: new Types.ObjectId(SEED_IDS.enrollmentEcuacionesId),
// 			},
// 		];

// 		// Crear códigos de inscripción
// 		const enrollmentCodes = courseSeeds.map((course) => {
// 			let baseCode = course.name.replace(/[^A-Za-z0-9]/g, '').substring(0, 5);

// 			if (baseCode.length < 5) {
// 				const randomDigits = Math.floor(1000 + Math.random() * 9000).toString();
// 				baseCode += randomDigits.substring(0, 5 - baseCode.length);
// 			}

// 			const finalCode = baseCode.toUpperCase();

// 			return {
// 				_id: course.enrollmentCodeId,
// 				courseId: course._id,
// 				code: finalCode,
// 			};
// 		});

// 		await this.codeModel.insertMany(enrollmentCodes);
// 		await this.courseModel.insertMany(courseSeeds.map((course) => ({ ...course, isActive: true, units: [] })));

// 		this.logger.log('Cursos y códigos de inscripción insertados correctamente.');
// 	}
// }
