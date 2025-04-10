import {
	BadRequestException,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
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
			requirements: unit.requirements ?? [],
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
		const course = await this.courseModel.findById(courseId).lean();
		if (!course) {
			throw new NotFoundException('Curso no encontrado.');
		}

		if (course.units.length <= 1) {
			throw new BadRequestException(
				'No se puede reordenar: el curso solo tiene una unidad',
			);
		}

		const currentUnits = course.units;

		// Filtrar y extraer la unidad que se quiere mover/editar
		const unitToUpdate = currentUnits.find(
			(u: any) => u._id.toString() === unitId,
		);
		if (!unitToUpdate) {
			throw new NotFoundException('Unidad no encontrada.');
		}

		// Actualizar título / descripción si se incluye
		unitToUpdate.title = unit.title ?? unitToUpdate.title;
		unitToUpdate.description = unit.description ?? unitToUpdate.description;

		// Eliminar la unidad actual para reinsertarla
		const remainingUnits = currentUnits.filter(
			(u: any) => u._id.toString() !== unitId,
		);

		// Determinar nueva posición
		const newOrder = unit.order ?? unitToUpdate.order;
		const clampedOrder = Math.max(1, Math.min(newOrder, currentUnits.length));

		// Insertar en nueva posición
		remainingUnits.splice(clampedOrder - 1, 0, unitToUpdate);

		// Reasignar order y requirements
		const reorderedUnits = remainingUnits.map((u: any, index: number) => {
			const newUnitOrder = index + 1;
			const newRequirements =
				newUnitOrder === 1
					? []
					: Array.from({ length: newUnitOrder - 1 }, (_, i) => i + 1);
			return {
				...u,
				order: newUnitOrder,
				requirements: newRequirements,
			};
		});

		// Actualizar curso completo
		const updated = await this.courseModel
			.findByIdAndUpdate(
				courseId,
				{ units: reorderedUnits },
				{ new: true, runValidators: true },
			)
			.lean();

		if (!updated) {
			throw new NotFoundException('Error al actualizar la unidad.');
		}

		return mapToDomainCourse(updated);
	}

	async removeUnit(courseId: string, unitId: string): Promise<Course> {
		const course = await this.courseModel.findById(courseId).lean();

		if (!course) {
			throw new NotFoundException('Curso no encontrado.');
		}

		const remainingUnits = course.units.filter(
			(u: any) => u._id.toString() !== unitId,
		);

		// Reasignar orden y requirements
		const reorderedUnits = remainingUnits.map((unit: any, index: number) => {
			const newOrder = index + 1;
			const newRequirements =
				newOrder === 1
					? []
					: Array.from({ length: newOrder - 1 }, (_, i) => i + 1);
			return {
				...unit,
				order: newOrder,
				requirements: newRequirements,
			};
		});

		// Actualizar el curso completo con las unidades reordenadas
		const updated = await this.courseModel
			.findByIdAndUpdate(
				courseId,
				{ units: reorderedUnits },
				{ new: true, runValidators: true },
			)
			.lean();

		if (!updated) {
			throw new NotFoundException(
				'Error al actualizar unidades después de la eliminación.',
			);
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
			requirements: topic.requirements ?? [],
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
		// Obtener curso completo
		const course = await this.courseModel.findById(courseId).lean();
		if (!course) {
			throw new NotFoundException('Curso no encontrado.');
		}

		// Buscar unidad
		const unit = course.units.find((u: any) => u._id.toString() === unitId);
		if (!unit) {
			throw new NotFoundException('Unidad no encontrada.');
		}

		// Buscar tópico a actualizar
		const topicToUpdate = unit.topics.find(
			(t: any) => t._id.toString() === topicId,
		);
		if (!topicToUpdate) {
			throw new NotFoundException('Tópico no encontrado.');
		}

		// Actualizar campos editables
		topicToUpdate.title = topic.title ?? topicToUpdate.title;
		topicToUpdate.type = topic.type ?? topicToUpdate.type;
		topicToUpdate.content = topic.content ?? topicToUpdate.content;
		topicToUpdate.videoUrl = topic.videoUrl ?? topicToUpdate.videoUrl;

		// Remover el tópico de la lista
		const remainingTopics = unit.topics.filter(
			(t: any) => t._id.toString() !== topicId,
		);

		// Insertar en la nueva posición
		const newOrder = topic.order ?? topicToUpdate.order;
		const clampedOrder = Math.max(1, Math.min(newOrder, unit.topics.length));
		remainingTopics.splice(clampedOrder - 1, 0, topicToUpdate);

		// Reordenar y recalcular requirements
		const reorderedTopics = remainingTopics.map((t: any, index: number) => {
			const newTopicOrder = index + 1;
			const newRequirements =
				newTopicOrder === 1
					? []
					: Array.from({ length: newTopicOrder - 1 }, (_, i) => i + 1);
			return {
				...t,
				order: newTopicOrder,
				requirements: newRequirements,
			};
		});

		// Reemplazar la unidad con la nueva lista de tópicos
		const updatedUnits = course.units.map((u: any) =>
			u._id.toString() === unitId ? { ...u, topics: reorderedTopics } : u,
		);

		// Actualizar el curso completo
		const updated = await this.courseModel
			.findByIdAndUpdate(
				courseId,
				{ units: updatedUnits },
				{ new: true, runValidators: true },
			)
			.lean();

		if (!updated) {
			throw new NotFoundException('Error al actualizar el tópico.');
		}

		return mapToDomainCourse(updated);
	}

	async removeTopic(
		courseId: string,
		unitId: string,
		topicId: string,
	): Promise<Course> {
		const course = await this.courseModel.findById(courseId).lean();
		if (!course) {
			throw new NotFoundException('Curso no encontrado.');
		}

		const unit = course.units.find((u: any) => u._id.toString() === unitId);
		if (!unit) {
			throw new NotFoundException('Unidad no encontrada.');
		}

		// Filtrar tópicos restantes
		const remainingTopics = unit.topics.filter(
			(t: any) => t._id.toString() !== topicId,
		);

		// Reasignar orden y requirements
		const reorderedTopics = remainingTopics.map((topic: any, index: number) => {
			const newOrder = index + 1;
			const newRequirements =
				newOrder === 1
					? []
					: Array.from({ length: newOrder - 1 }, (_, i) => i + 1);
			return {
				...topic,
				order: newOrder,
				requirements: newRequirements,
			};
		});

		// Reemplazar los tópicos en la unidad
		const updatedUnits = course.units.map((u: any) =>
			u._id.toString() === unitId ? { ...u, topics: reorderedTopics } : u,
		);

		// Actualizar el curso completo
		const updated = await this.courseModel
			.findByIdAndUpdate(
				courseId,
				{ units: updatedUnits },
				{ new: true, runValidators: true },
			)
			.lean();

		if (!updated) {
			throw new NotFoundException('Error al actualizar los tópicos.');
		}

		return mapToDomainCourse(updated);
	}
}
