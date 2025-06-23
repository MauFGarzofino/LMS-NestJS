import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { Course } from '../../domain/entities/course.entity';
import { Unit } from '../../domain/entities/unit.entity';
import { UnitRepositoryInterface } from '../../domain/interfaces/unit-repository';
import { CourseModel } from '../schemas/course.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Topic } from '../../domain/entities/topic.entity';
import { Subtopic } from '../../domain/entities/subtopic.entity';
import { generateSlug } from 'src/utils/middleware/generate-slug.middleware';

@Injectable()
export class MongoUnitRepository implements UnitRepositoryInterface {
	constructor(
		@InjectModel(Course.name)
		private readonly courseModel: CourseModel,
	) {}

	async addUnit(courseId: string, unit: Partial<Unit>): Promise<Unit> {
		const updated = await this.courseModel
			.findByIdAndUpdate(courseId, { $push: { units: unit } }, { new: true, runValidators: true })
			.lean();

		if (!updated) {
			throw new NotFoundException('Curso no encontrado para agregar unidad.');
		}

		const addedUnit = updated.units.find((u: any) => u.slug === unit.slug);
		if (!addedUnit) {
			throw new InternalServerErrorException('No se pudo recuperar la unidad recién creada.');
		}

		return new Unit({
			...addedUnit,
			topics: [], // vacío por defecto
		});
	}

	async updateUnit(courseId: string, unitId: string, partial: Partial<Unit>): Promise<Unit> {
		const course = await this.courseModel.findById(courseId).lean();
		if (!course) {
			throw new NotFoundException('Curso no encontrado.');
		}

		const unitIdStr = unitId.toString();

		// Buscar la unidad actual
		const unitToUpdate = course.units?.find((u: any) => u._id?.toString?.() === unitIdStr);
		if (!unitToUpdate) {
			throw new NotFoundException('Unidad no encontrada.');
		}

		// Actualizar campos
		unitToUpdate.title = partial.title ?? unitToUpdate.title;
		unitToUpdate.description = partial.description ?? unitToUpdate.description;

		// Regenerar slug si se cambió el título
		const baseSlug = generateSlug(unitToUpdate.title);
		let uniqueSlug = baseSlug;
		let i = 1;
		while (course.units?.some((u: any) => u._id.toString() !== unitIdStr && u.slug === uniqueSlug)) {
			uniqueSlug = `${baseSlug}-${i++}`;
		}
		unitToUpdate.slug = uniqueSlug;

		// Reordenamiento
		const newOrder = partial.order ?? unitToUpdate.order;
		const remainingUnits = course.units.filter((u: any) => u._id.toString() !== unitIdStr);
		const clampedOrder = Math.max(1, Math.min(newOrder, course.units.length));
		remainingUnits.splice(clampedOrder - 1, 0, unitToUpdate);

		const reorderedUnits = remainingUnits.map((u: any, index: number) => ({
			...u,
			order: index + 1,
		}));

		// Actualizar curso
		const updated = await this.courseModel
			.findByIdAndUpdate(courseId, { units: reorderedUnits }, { new: true, runValidators: true })
			.lean();

		if (!updated) {
			throw new NotFoundException('Error al actualizar la unidad.');
		}

		// Buscar y retornar la unidad actualizada
		const updatedUnit = updated.units.find((u: any) => u._id.toString() === unitIdStr);
		if (!updatedUnit) {
			throw new InternalServerErrorException('No se pudo obtener la unidad actualizada.');
		}

		return new Unit({
			...updatedUnit,
			topics: (updatedUnit.topics ?? []).map(
				(t: any) =>
					new Topic({
						...t,
						subtopics: (t.subtopics ?? []).map(
							(s: any) =>
								new Subtopic({
									type: s.type,
									completionType: s.completionType,
									videoUrl: s.videoUrl,
									downloadUrl: s.downloadUrl,
									content: s.content,
									quiz: s.quiz?.map((q: any) => ({
										...q,
										id: q._id?.toString?.() ?? '',
										questionText: q.questionText ?? '',
										options: (q.options ?? []).map((opt: any) => ({
											text: opt.text ?? '',
											isCorrect: opt.isCorrect ?? false,
										})),
									})),
								}),
						),
					}),
			),
		});
	}

	async removeUnit(courseId: string, unitId: string): Promise<void> {
		const course = await this.courseModel.findById(courseId).lean();
		if (!course) {
			throw new NotFoundException('Curso no encontrado.');
		}

		const unitIdStr = unitId.toString();

		// Verificar si existe la unidad
		const unitExists = course.units.some((u: any) => u._id?.toString?.() === unitIdStr);
		if (!unitExists) {
			throw new NotFoundException('Unidad no encontrada.');
		}

		// Eliminar la unidad
		const remainingUnits = course.units.filter((u: any) => u._id?.toString?.() !== unitIdStr);

		// Reordenar las unidades
		const reorderedUnits = remainingUnits.map((unit: any, index: number) => ({
			...unit,
			order: index + 1,
		}));

		// Guardar los cambios
		const updated = await this.courseModel
			.findByIdAndUpdate(courseId, { units: reorderedUnits }, { new: true, runValidators: true })
			.lean();

		if (!updated) {
			throw new NotFoundException('Error al eliminar la unidad.');
		}
	}

	async getUnits(courseId: string): Promise<Unit[]> {
		const course = await this.courseModel.findById(courseId).lean();

		if (!course) {
			throw new NotFoundException('Curso no encontrado.');
		}

		const units = (course.units ?? []).map(
			(u: any) =>
				new Unit({
					...u,
					topics: (u.topics ?? []).map(
						(t: any) =>
							new Topic({
								...t,
								subtopics: (t.subtopics ?? []).map((s: any) => new Subtopic(s)),
							}),
					),
				}),
		);

		return units;
	}
}
