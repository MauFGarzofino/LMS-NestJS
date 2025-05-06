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
	async findAll({
		page,
		limit,
	}: {
		page: number;
		limit: number;
	}): Promise<PaginationResult<Course>> {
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
						majorId: 1,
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
					majorId: 1,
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
			majorId: course.majorId,
			teacherId: course.teacherId,
			units: course.units ?? [],
		}).save();

		const codeDoc = await new this.enrollmentCodeModel({
			code: enrollmentCode,
			courseId: createdCourse._id,
			isActive: true,
		}).save();

		// Relacionar el código de inscripción al curso
		createdCourse.enrollmentCodeId = codeDoc._id as Types.ObjectId;
		await createdCourse.save();

		return mapToDomainCourseWithCode(createdCourse, codeDoc);
	}

	// Para rol DOCENTE
	async update(id: string, changes: Partial<Course>): Promise<Course> {
		const updateData = filterDefinedFields<Course>({
			name: changes.name,
			description: changes.description,
			image: changes.image,
			isActive: changes.isActive,
			majorId: changes.majorId,
			teacherId: changes.teacherId,
			units: changes.units,
		});

		const updated = await this.courseModel
			.findOneAndUpdate({ _id: id, isActive: true }, updateData, {
				new: true,
				runValidators: true,
			})
			.lean();

		if (!updated) throw new NotFoundException('Course not found');
		return mapToDomainCourse(updated);
	}

	// Para rol ADMIN y DOCENTE
	async softDelete(id: string): Promise<Course> {
		const updated = await this.courseModel
			.findByIdAndUpdate(id, { isActive: false }, { new: true })
			.lean();

		if (!updated) throw new NotFoundException('Course not found');
		return mapToDomainCourse(updated);
	}

	// Para rol STUDENT
	async findByMajor(majorId: string): Promise<Course[]> {
		const courses = await this.courseModel
			.find({ majorId, isActive: true })
			.lean();

		if (!courses || courses.length === 0) {
			throw new NotFoundException('No se encontraron cursos para esta carrera');
		}

		return courses.map(mapToDomainCourse);
	}

	// Para rol STUDENT o sin rol (si se espera mostrar cursos en la landing page)
	async findPublicCoursesFiltered(
		filters: FindPublicCoursesFilter,
	): Promise<PaginationResult<PublicCourseInfo>> {
		const match: any = { isActive: true };

		if (filters.majorId) match.majorId = filters.majorId;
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
		const doc = await this.enrollmentCodeModel.findOne({ code }).lean();
		if (!doc) return null;

		return new EnrollmentCode({
			id: doc._id.toString(),
			code: doc.code,
			courseId: doc.courseId.toString(),
			createdAt: doc.createdAt,
		});
	}

	async findManyByIds(courseIds: string[]): Promise<LiteCourseInfo[]> {
		const courseDocs = await this.courseModel.aggregate<LiteCourseInfoDocument>(
			[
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
			],
		);

		return courseDocs.map(mapToLiteCourseInfoForProgress);
	}
}
