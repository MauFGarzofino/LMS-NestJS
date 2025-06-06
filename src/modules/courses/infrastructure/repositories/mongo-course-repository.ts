import { Injectable, NotFoundException } from '@nestjs/common';
import { CourseRepositoryInterface } from '../../domain/interfaces/course-repository';
import { InjectModel } from '@nestjs/mongoose';
import { CourseModel } from '../schemas/course.schema';
import { Course } from '../../domain/entities/course.entity';
import {
	mapToCourseAdminList,
	mapToDomainCourse,
	mapToDomainCourseWithCode,
	mapToFullCourse,
	mapToLiteCourseInfoForProgress,
} from '../mappers/course.mapper';
import { filterDefinedFields } from 'src/utils/filter-defined-fileds';
import { EnrollmentCode } from '../../domain/entities/enrollment-code.entity';
import { EnrollmentCodeModel } from '../schemas/enrollment-code.schema';
import { Types } from 'mongoose';
import { FindPublicCoursesFilter } from 'src/utils/types/filters/find-public-courses-filter.type';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { PublicCourseInfo } from 'src/utils/types/public-course-info.type';
import { LiteCourseInfo } from '../../domain/value-objects/lite-course-info';
import { LiteCourseInfoDocument } from '../types/course.types';

@Injectable()
export class MongoCourseRepository implements CourseRepositoryInterface {
	constructor(
		@InjectModel(Course.name)
		private readonly courseModel: CourseModel,

		@InjectModel(EnrollmentCode.name)
		private readonly enrollmentCodeModel: EnrollmentCodeModel,
	) {}

	// Para rol ADMIN
	/* Ya no se trae toda la estructura (units/topics) porque se usará 
	desde una vista administrativa, que solo necesita un resumen general del curso. */
	async findAll({ page, limit }: { page: number; limit: number }): Promise<PaginationResult<Course>> {
		const query = { isActive: true };

		const [docs, totalCount] = await Promise.all([
			this.courseModel.aggregate([
				{ $match: query },
				{ $sort: { createdAt: -1 } },
				{ $skip: (page - 1) * limit },
				{ $limit: limit },
				{
					$addFields: {
						teacherObjectId: { $toObjectId: '$teacherId' },
					},
				},
				{
					$lookup: {
						from: 'users',
						localField: 'teacherObjectId',
						foreignField: '_id',
						as: 'teacher',
					},
				},
				{ $unwind: { path: '$teacher', preserveNullAndEmptyArrays: true } },
				{
					$lookup: {
						from: 'enrollmentcodes',
						localField: 'enrollmentCodeId',
						foreignField: '_id',
						as: 'enrollmentCode',
					},
				},
				{
					$unwind: {
						path: '$enrollmentCode',
						preserveNullAndEmptyArrays: true,
					},
				},
				{
					$project: {
						name: 1,
						description: 1,
						image: 1,
						isActive: 1,
						programId: 1,
						teacherId: 1,
						createdAt: 1,
						updatedAt: 1,
						enrollmentCode: '$enrollmentCode.code',
						teacherFirstName: '$teacher.firstName',
						teacherLastName: '$teacher.lastName',
					},
				},
			]),

			this.courseModel.countDocuments(query),
		]);

		const courses = docs.map((doc) => mapToCourseAdminList(doc));

		return { results: courses, totalCount };
	}

	// Para rol DOCENTE - STUDENT (filtrando code probablemente)
	async findById(id: string): Promise<Course> {
		const results = await this.courseModel.aggregate([
			{ $match: { _id: new Types.ObjectId(id), isActive: true } },
			{
				$addFields: {
					teacherObjectId: { $toObjectId: '$teacherId' },
				},
			},
			{
				$lookup: {
					from: 'users',
					localField: 'teacherObjectId',
					foreignField: '_id',
					as: 'teacher',
				},
			},
			{
				$unwind: {
					path: '$teacher',
					preserveNullAndEmptyArrays: true,
				},
			},
			{
				$lookup: {
					from: 'enrollmentcodes',
					localField: 'enrollmentCodeId',
					foreignField: '_id',
					as: 'enrollmentCode',
				},
			},
			{
				$unwind: {
					path: '$enrollmentCode',
					preserveNullAndEmptyArrays: true,
				},
			},
			{
				$project: {
					name: 1,
					description: 1,
					image: 1,
					isActive: 1,
					programId: 1,
					teacherId: 1,
					teacherFirstName: '$teacher.firstName',
					teacherLastName: '$teacher.lastName',
					units: 1,
					createdAt: 1,
					updatedAt: 1,
					enrollmentCode: '$enrollmentCode.code',
				},
			},
		]);

		const doc = results[0];
		if (!doc) throw new NotFoundException('Course not found');

		return mapToFullCourse(doc);
	}

	// Para rol Admin únicamente (según el flujo)
	async create(course: Course, enrollmentCode: string): Promise<Course> {
		const createdCourse = await new this.courseModel({
			name: course.name,
			description: course.description ?? '',
			image: course.image ?? '',
			isActive: course.isActive ?? true,
			programId: new Types.ObjectId(course.programId),
			teacherId: course.teacherId ? new Types.ObjectId(course.teacherId) : undefined,
			units: course.units ?? [],
			academicLevel: course.academicLevel,
			academicPeriod: course.academicPeriod,
		}).save();

		const codeDoc = await new this.enrollmentCodeModel({
			code: enrollmentCode,
			courseId: createdCourse._id,
			isActive: true,
		}).save();

		createdCourse.enrollmentCodeId = codeDoc._id as Types.ObjectId;
		await createdCourse.save();

		return mapToDomainCourseWithCode(createdCourse, codeDoc);
	}

	// Para rol DOCENTE
	async update(id: string, changes: Partial<Course>): Promise<Course> {
		const updateData: any = filterDefinedFields({
			name: changes.name,
			description: changes.description,
			image: changes.image,
			isActive: changes.isActive,
			units: changes.units,
			academicLevel: changes.academicLevel,
			academicPeriod: changes.academicPeriod,
		});

		if (changes.programId) updateData.programId = new Types.ObjectId(changes.programId);
		if (changes.teacherId) updateData.teacherId = new Types.ObjectId(changes.teacherId);

		const updated = await this.courseModel
			.findOneAndUpdate({ _id: new Types.ObjectId(id), isActive: true }, updateData, {
				new: true,
				runValidators: true,
			})
			.lean();

		if (!updated) throw new NotFoundException('Course not found');
		return mapToDomainCourse(updated);
	}

	// Para rol ADMIN y DOCENTE
	async softDelete(id: string): Promise<Course> {
		const updated = await this.courseModel.findByIdAndUpdate(id, { isActive: false }, { new: true }).lean();

		if (!updated) throw new NotFoundException('Course not found');
		return mapToDomainCourse(updated);
	}

	// Para rol STUDENT
	async findByMajor(programId: string): Promise<Course[]> {
		const courses = await this.courseModel.find({ programId, isActive: true }).lean();

		if (!courses || courses.length === 0) {
			throw new NotFoundException('No se encontraron cursos para esta carrera');
		}

		return courses.map(mapToDomainCourse);
	}

	// Para rol STUDENT o sin rol (si se espera mostrar cursos en la landing page)
	async findPublicCoursesFiltered(filters: FindPublicCoursesFilter): Promise<PaginationResult<PublicCourseInfo>> {
		const match: any = { isActive: true };

		if (filters.programId) match.programId = filters.programId;
		if (filters.teacherId) match.teacherId = filters.teacherId;
		if (filters.name) match.name = { $regex: filters.name, $options: 'i' };

		const page = filters.page ?? 1;
		const limit = filters.limit ?? 6;
		const skip = (page - 1) * limit;

		const [docs, totalCount] = await Promise.all([
			this.courseModel.aggregate([
				{ $match: match },
				{ $sort: { createdAt: -1 } },
				{ $skip: skip },
				{ $limit: limit },
				{
					$addFields: {
						teacherObjectId: { $toObjectId: '$teacherId' },
					},
				},
				{
					$lookup: {
						from: 'users',
						localField: 'teacherObjectId',
						foreignField: '_id',
						as: 'teacher',
					},
				},
				{ $unwind: '$teacher' },
				{
					$project: {
						name: 1,
						description: 1,
						image: 1,
						teacherFirstName: '$teacher.firstName',
						teacherLastName: '$teacher.lastName',
					},
				},
			]),
			this.courseModel.countDocuments(match),
		]);

		const results = docs.map((doc) => ({
			name: doc.name,
			description: doc.description ?? '',
			image: doc.image ?? '',
			teacherName: `${doc.teacherFirstName} ${doc.teacherLastName}`,
		}));

		return { results, totalCount };
	}

	async findEnrollmentCodeByCode(code: string): Promise<EnrollmentCode | null> {
		console.log(code);
		const doc = await this.enrollmentCodeModel.findOne({ code }).lean();
		console.log(doc);
		if (!doc) return null;

		return new EnrollmentCode({
			id: doc._id.toString(),
			code: doc.code,
			courseId: doc.courseId.toString(),
			createdAt: doc.createdAt,
		});
	}

	async findManyByIds(courseIds: string[]): Promise<LiteCourseInfo[]> {
		const courseDocs = await this.courseModel.aggregate<LiteCourseInfoDocument>([
			{
				$match: {
					_id: { $in: courseIds.map((id) => new Types.ObjectId(id)) },
				},
			},
			{
				$addFields: {
					teacherObjectId: { $toObjectId: '$teacherId' },
				},
			},
			{
				$lookup: {
					from: 'users',
					localField: 'teacherObjectId',
					foreignField: '_id',
					as: 'teacher',
				},
			},
			{ $unwind: { path: '$teacher', preserveNullAndEmptyArrays: true } },
			{
				$project: {
					_id: 1,
					name: 1,
					description: 1,
					image: 1,
					teacherName: {
						$concat: ['$teacher.firstName', ' ', '$teacher.lastName'],
					},
				},
			},
		]);

		return courseDocs.map(mapToLiteCourseInfoForProgress);
	}

	async assignTeacher(courseId: string, teacherId: string): Promise<Course> {
		const updated = await this.courseModel.findByIdAndUpdate(courseId, { $set: { teacherId } }, { new: true });

		if (!updated) throw new NotFoundException('Curso no encontrado');

		return mapToDomainCourse(updated);
	}

	async unassignTeacher(courseId: string): Promise<Course> {
		const updated = await this.courseModel.findByIdAndUpdate(courseId, { $unset: { teacherId: '' } }, { new: true });

		if (!updated) throw new NotFoundException('Curso no encontrado');

		return mapToDomainCourse(updated);
	}

	async findGroupedByAcademicLevel(programId: string): Promise<{
		groupBy: string;
		data: {
			academicLevel: number;
			courses: LiteCourseInfo[];
		}[];
	}> {
		let objectId: Types.ObjectId;
		try {
			objectId = new Types.ObjectId(programId);
		} catch (error) {
			throw new Error('ID de programa inválido');
		}

		const pipeline = [
			{
				$match: {
					programId: objectId,
					isActive: true,
				},
			},
			{
				$addFields: {
					teacherObjectId: { $toObjectId: '$teacherId' },
				},
			},
			{
				$lookup: {
					from: 'programs',
					localField: 'programId',
					foreignField: '_id',
					as: 'program',
				},
			},
			{ $unwind: '$program' },
			{
				$lookup: {
					from: 'users',
					localField: 'teacherObjectId',
					foreignField: '_id',
					as: 'teacher',
				},
			},
			{
				$unwind: {
					path: '$teacher',
					preserveNullAndEmptyArrays: true,
				},
			},
			{
				$project: {
					_id: 1,
					name: 1,
					description: 1,
					image: 1,
					academicLevel: 1,
					academicPeriod: 1,
					programType: '$program.programType',
					teacherName: {
						$cond: {
							if: { $and: ['$teacher.firstName', '$teacher.lastName'] },
							then: { $concat: ['$teacher.firstName', ' ', '$teacher.lastName'] },
							else: '',
						},
					},
				},
			},
		];

		const raw = await this.courseModel.aggregate(pipeline);

		const grouped: Record<number, LiteCourseInfo[]> = {};
		let programType = 'pregrado'; // fallback

		for (const doc of raw) {
			const level = doc.academicLevel;
			if (!grouped[level]) grouped[level] = [];

			grouped[level].push(
				new LiteCourseInfo({
					id: doc._id.toString(),
					name: doc.name,
					description: doc.description,
					image: doc.image,
					academicLevel: doc.academicLevel,
					academicPeriod: doc.academicPeriod,
					teacherName: doc.teacherName || '',
				}),
			);

			if (doc.programType) {
				programType = doc.programType;
			}
		}

		const groupBy = programType === 'posgrado' ? 'módulo' : programType === 'pregrado' ? 'semestre' : 'nivel';

		const result = Object.entries(grouped)
			.map(([level, courses]) => ({
				academicLevel: Number(level),
				courses,
			}))
			.sort((a, b) => a.academicLevel - b.academicLevel);

		return {
			groupBy,
			data: result,
		};
	}
}
