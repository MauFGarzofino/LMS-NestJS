import { Injectable, NotFoundException } from '@nestjs/common';
import { Topic } from '../../domain/entities/topic.entity';
import { Unit } from '../../domain/entities/unit.entity';
import {
	CourseServiceInterface,
	FindPublicCoursesFilter,
} from '../../domain/interfaces/course-repository';
import { InjectModel } from '@nestjs/mongoose';
import { CourseModel } from '../schemas/course.schema';
import { Course } from '../../domain/entities/course.entity';
import {
	mapToCourseAdminList,
	mapToDomainCourse,
	mapToDomainCourseWithCode,
	mapToFullCourse,
} from '../mappers/course.mapper';
import { filterDefinedFields } from 'src/utils/filter-defined-fileds';
import { EnrollmentCode } from '../../domain/entities/enrollment-code.entity';
import { EnrollmentCodeModel } from '../schemas/enrollment-code.schema';
import { Types } from 'mongoose';

interface PaginationResult<T> {
	results: T[];
	totalCount: number;
}

type PublicCourseInfo = {
	name: string;
	description?: string;
	image?: string;
	teacherName: string;
};

@Injectable()
export class MongoCourseRepository implements CourseServiceInterface {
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

	async addUnit(courseId: string, unit: Unit): Promise<Course> {
		const rawUnit = {
			title: unit.title,
			description: unit.description,
			order: unit.order,
			topics: [],
		};

		const updated = await this.courseModel
			.findByIdAndUpdate(
				courseId,
				{ $push: { units: rawUnit } },
				{ new: true, runValidators: true },
			)
			.lean();

		if (!updated) {
			throw new NotFoundException('Curso no encontrado para agregar unidad.');
		}

		return mapToDomainCourse(updated);
	}

	async updateUnit(
		courseId: string,
		unitId: string,
		unit: Partial<Unit>,
	): Promise<Course> {
		const updated = await this.courseModel
			.findOneAndUpdate(
				{ _id: courseId, 'units._id': unitId },
				{
					$set: {
						'units.$.title': unit.title,
						'units.$.description': unit.description,
						'units.$.order': unit.order,
					},
				},
				{ new: true, runValidators: true },
			)
			.lean();

		if (!updated) {
			throw new NotFoundException('Unidad no encontrada.');
		}

		return mapToDomainCourse(updated);
	}

	async removeUnit(courseId: string, unitId: string): Promise<Course> {
		const updated = await this.courseModel
			.findOneAndUpdate(
				{ _id: courseId, 'units._id': unitId },
				{ $pull: { units: { _id: unitId } } },
				{ new: true },
			)
			.lean();

		if (!updated) {
			throw new NotFoundException('Unidad no encontrados.');
		}

		return mapToDomainCourse(updated);
	}

	async addTopic(
		courseId: string,
		unitId: string,
		topic: Topic,
	): Promise<Course> {
		const rawTopic = {
			title: topic.title,
			type: topic.type,
			content: topic.content,
			videoUrl: topic.videoUrl,
			order: topic.order,
		};

		const updated = await this.courseModel
			.findOneAndUpdate(
				{ _id: courseId },
				{ $push: { 'units.$[unit].topics': rawTopic } },
				{
					arrayFilters: [{ 'unit._id': unitId }],
					new: true,
					runValidators: true,
				},
			)
			.lean();

		if (!updated) {
			throw new NotFoundException(
				'Curso o unidad no encontrados para agregar el tópico.',
			);
		}
		return mapToDomainCourse(updated);
	}

	async updateTopic(
		courseId: string,
		unitId: string,
		topicId: string,
		topic: Partial<Topic>,
	): Promise<Course> {
		const updated = await this.courseModel
			.findOneAndUpdate(
				{ _id: courseId, 'units._id': unitId, 'units.topics._id': topicId },
				{
					$set: {
						'units.$[unit].topics.$[topic].title': topic.title,
						'units.$[unit].topics.$[topic].type': topic.type,
						'units.$[unit].topics.$[topic].content': topic.content,
						'units.$[unit].topics.$[topic].videoUrl': topic.videoUrl,
						'units.$[unit].topics.$[topic].order': topic.order,
					},
				},
				{
					arrayFilters: [{ 'unit._id': unitId }, { 'topic._id': topicId }],
					new: true,
					runValidators: true,
				},
			)
			.lean();
		if (!updated) {
			throw new NotFoundException('Tópico no encontrado.');
		}
		return mapToDomainCourse(updated);
	}

	async removeTopic(
		courseId: string,
		unitId: string,
		topicId: string,
	): Promise<Course> {
		const updated = await this.courseModel
			.findOneAndUpdate(
				{ _id: courseId, 'units._id': unitId, 'units.topics._id': topicId },
				{ $pull: { 'units.$[unit].topics': { _id: topicId } } },
				{ arrayFilters: [{ 'unit._id': unitId }], new: true },
			)
			.lean();
		if (!updated) {
			throw new NotFoundException('Tópico no encontrado.');
		}
		return mapToDomainCourse(updated);
	}
}
