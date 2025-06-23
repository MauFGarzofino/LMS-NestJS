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
import { buildFullCourseAggregationPipeline } from '../course.aggregation';

@Injectable()
export class MongoCourseRepository implements CourseRepositoryInterface {
	constructor(
		@InjectModel(Course.name)
		private readonly courseModel: CourseModel,

		@InjectModel(EnrollmentCode.name)
		private readonly enrollmentCodeModel: EnrollmentCodeModel,
	) {}

	async findAll({ page, limit }: { page: number; limit: number }): Promise<PaginationResult<Course>> {
		const query = { isActive: true };

		const [docs, totalCount] = await Promise.all([
			this.courseModel.aggregate([
				{ $match: query },
				{ $sort: { createdAt: -1 } },
				{ $skip: (page - 1) * limit },
				{ $limit: limit },
				{
					$lookup: {
						from: 'users',
						localField: 'teacherId',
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
						slug: 1,
						description: 1,
						headerImage: 1,
						isActive: 1,
						programId: 1,
						teacherId: 1,
						academicLevel: 1,
						academicPeriod: 1,
						evaluationCriteria: 1,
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
		const pipeline = buildFullCourseAggregationPipeline({ _id: new Types.ObjectId(id) });
		const results = await this.courseModel.aggregate(pipeline);

		const doc = results[0];
		if (!doc) throw new NotFoundException('Course not found');

		return mapToFullCourse(doc);
	}

	async findBySlugAndProgramId(slug: string, programId: string): Promise<Course | null> {
		const pipeline = buildFullCourseAggregationPipeline({
			slug,
			programId: new Types.ObjectId(programId),
		});

		const results = await this.courseModel.aggregate(pipeline);
		const doc = results[0];
		if (!doc) return null;

		return mapToFullCourse(doc);
	}

	// Para rol Admin únicamente (según el flujo)
	async create(course: Course, enrollmentCode: string): Promise<Course> {
		const createdCourse = await new this.courseModel({
			name: course.name,
			slug: course.slug,
			description: course.description ?? '',
			headerImage: course.headerImage ?? '',
			isActive: course.isActive ?? true,
			programId: course.programId ? new Types.ObjectId(course.programId) : undefined,
			teacherId: course.teacherId ? new Types.ObjectId(course.teacherId) : undefined,
			teacherName: course.teacherName ?? '',
			units: course.units ?? [],
			academicLevel: course.academicLevel,
			academicPeriod: course.academicPeriod,
			subjectCode: course.subjectCode ?? '',
			group: course.group ?? '',
			evaluationCriteria: course.evaluationCriteria ?? undefined,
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
			slug: changes.slug,
			description: changes.description,
			headerImage: changes.headerImage,
			isActive: changes.isActive,
			units: changes.units,
			academicLevel: changes.academicLevel,
			academicPeriod: changes.academicPeriod,
			subjectCode: changes.subjectCode,
			group: changes.group,
			teacherName: changes.teacherName,
			evaluationCriteria: changes.evaluationCriteria,
		});

		if (changes.programId) {
			updateData.programId = new Types.ObjectId(changes.programId);
		}
		if (changes.teacherId) {
			updateData.teacherId = new Types.ObjectId(changes.teacherId);
		}

		const courseDoc = await this.courseModel.findOneAndUpdate(
			{ _id: new Types.ObjectId(id), isActive: true },
			updateData,
			{ new: true, runValidators: true },
		);

		if (!courseDoc) throw new NotFoundException('Course not found');

		if (changes.enrollmentCode && courseDoc.enrollmentCodeId) {
			await this.enrollmentCodeModel.findByIdAndUpdate(
				courseDoc.enrollmentCodeId,
				{ code: changes.enrollmentCode },
				{ new: true },
			);
		}

		const codeDoc = await this.enrollmentCodeModel.findById(courseDoc.enrollmentCodeId).lean();

		if (!codeDoc) {
			throw new NotFoundException('Enrollment code not found for this course');
		}

		return mapToDomainCourseWithCode(courseDoc.toObject(), codeDoc);
	}

	// Para rol STUDENT
	async findByProgram(programId: string): Promise<Course[]> {
		const programObjectId = new Types.ObjectId(programId);

		const courses = await this.courseModel.find({ programId: programObjectId, isActive: true }).lean();
		if (!courses || courses.length === 0) {
			throw new NotFoundException('No se encontraron cursos para esta carrera');
		}

		return courses.map(mapToDomainCourse);
	}

	async findPublicCoursesFiltered(filters: FindPublicCoursesFilter): Promise<PaginationResult<PublicCourseInfo>> {
		const match: any = { isActive: true };

		if (filters.programId) match.programId = new Types.ObjectId(filters.programId);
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
					$lookup: {
						from: 'users',
						localField: 'teacherId',
						foreignField: '_id',
						as: 'teacher',
					},
				},
				{ $unwind: { path: '$teacher', preserveNullAndEmptyArrays: true } },
				{
					$project: {
						name: 1,
						description: 1,
						headerImage: 1,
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
			headerImage: doc.headerImage ?? '',
			teacherName: doc.teacherFirstName ? `${doc.teacherFirstName} ${doc.teacherLastName}` : 'Sin docente asignado',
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
					localField: 'teacherId',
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
					headerImage: 1,
					teacherName: {
						$concat: ['$teacher.firstName', ' ', '$teacher.lastName'],
					},
				},
			},
		]);

		return courseDocs.map(mapToLiteCourseInfoForProgress);
	}

	async assignTeacher(courseId: string, teacherId: string): Promise<Course> {
		const updated = await this.courseModel.findByIdAndUpdate(
			courseId,
			{ $set: { teacherId: new Types.ObjectId(teacherId) } },
			{ new: true },
		);

		if (!updated) throw new NotFoundException('Curso no encontrado');

		return mapToDomainCourse(updated);
	}

	async unassignTeacher(courseId: string): Promise<Course> {
		const updated = await this.courseModel.findByIdAndUpdate(courseId, { $unset: { teacherId: '' } }, { new: true });

		if (!updated) throw new NotFoundException('Curso no encontrado');

		return mapToDomainCourse(updated);
	}

	async findGroupedByAcademicLevel(programId: string): Promise<{
		studyModality: string;
		data: {
			academicLevel: number;
			courses: LiteCourseInfo[];
		}[];
	}> {
		const objectId = new Types.ObjectId(programId);

		const pipeline = [
			{
				$match: {
					programId: objectId,
					isActive: true,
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
				$project: {
					_id: 1,
					name: 1,
					slug: 1,
					description: 1,
					headerImage: 1,
					academicLevel: 1,
					academicPeriod: 1,
					teacherName: 1,
					studyModality: '$program.studyModality',
				},
			},
		];

		const raw = await this.courseModel.aggregate(pipeline);

		const grouped: Record<number, LiteCourseInfo[]> = {};
		let studyModality = 'semestre'; // fallback

		for (const doc of raw) {
			const level = doc.academicLevel;
			if (!grouped[level]) grouped[level] = [];

			grouped[level].push(
				new LiteCourseInfo({
					id: doc._id.toString(),
					slug: doc.slug,
					name: doc.name,
					description: doc.description,
					headerImage: doc.headerImage,
					academicLevel: doc.academicLevel,
					academicPeriod: doc.academicPeriod,
					teacherName: doc.teacherName || '',
				}),
			);

			// tomar una sola vez
			if (doc.studyModality) {
				studyModality = doc.studyModality;
			}
		}

		const result = Object.entries(grouped)
			.map(([level, courses]) => ({
				academicLevel: Number(level),
				courses,
			}))
			.sort((a, b) => a.academicLevel - b.academicLevel);

		return {
			studyModality: studyModality,
			data: result,
		};
	}
}
