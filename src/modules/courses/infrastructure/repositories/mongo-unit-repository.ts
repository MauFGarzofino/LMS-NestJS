import {
	BadRequestException,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { Course } from '../../domain/entities/course.entity';
import { Unit } from '../../domain/entities/unit.entity';
import { UnitRepositoryInterface } from '../../domain/interfaces/unit-repository';
import { mapToDomainCourse } from '../mappers/course.mapper';
import { CourseModel } from '../schemas/course.schema';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class MongoUnitRepository implements UnitRepositoryInterface {
	constructor(
		@InjectModel(Course.name)
		private readonly courseModel: CourseModel,
	) {}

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
		const course = await this.courseModel.findById(courseId).lean();
		if (!course) {
			throw new NotFoundException('Curso no encontrado.');
		}

		if (course.units.length <= 1 && unit.order) {
			throw new BadRequestException(
				'No se puede reordenar: el curso solo tiene una unidad',
			);
		}

		const currentUnits = course.units;

		// Buscar unidad
		const unitToUpdate = currentUnits.find(
			(u: any) => u._id.toString() === unitId,
		);
		if (!unitToUpdate) {
			throw new NotFoundException('Unidad no encontrada.');
		}

		// Actualizar título / descripción si se incluye
		unitToUpdate.title = unit.title ?? unitToUpdate.title;
		unitToUpdate.description = unit.description ?? unitToUpdate.description;

		// Quitar y reinsertar
		const remainingUnits = currentUnits.filter(
			(u: any) => u._id.toString() !== unitId,
		);

		const newOrder = unit.order ?? unitToUpdate.order;
		const clampedOrder = Math.max(1, Math.min(newOrder, currentUnits.length));

		remainingUnits.splice(clampedOrder - 1, 0, unitToUpdate);

		// Reasignar solo el `order`, no requirements
		const reorderedUnits = remainingUnits.map((u: any, index: number) => ({
			...u,
			order: index + 1,
		}));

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
			return {
				...unit,
				order: newOrder,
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
}
