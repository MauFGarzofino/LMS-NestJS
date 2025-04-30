import {
	BadRequestException,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Major } from '../../domain/entities/major.entity';
import { MajorServiceInterface } from '../../domain/interfaces/major-repository';
import { MajorModel } from '../schemas/major.schema';
import { mapToDomainMajor } from '../mappers/major.mapper';
import { filterDefinedFields } from 'src/utils/filter-defined-fileds';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { Progress } from 'src/modules/progress/domain/entities/progress.entity';
import { ProgressModel } from 'src/modules/progress/infrastructure/schemas/progress.schema';
import { Course } from '../../domain/entities/course.entity';
import { CourseModel } from '../schemas/course.schema';

@Injectable()
export class MongoMajorRepository implements MajorServiceInterface {
	constructor(
		@InjectModel(Major.name)
		private readonly majorModel: MajorModel,

		@InjectModel(Progress.name)
		private readonly progressModel: ProgressModel,
	) {}

	async findAll({
		page,
		limit,
	}: {
		page: number;
		limit: number;
	}): Promise<PaginationResult<Major>> {
		const query = { isActive: true };

		const [results, totalCount] = await Promise.all([
			this.majorModel
				.find(query)
				.skip((page - 1) * limit)
				.limit(limit)
				.lean()
				.then((docs) => docs.map(mapToDomainMajor)),

			this.majorModel.countDocuments(query),
		]);

		return { results, totalCount };
	}

	async findById(id: string): Promise<Major> {
		const major = await this.majorModel.findById(id).lean();

		if (!major) throw new NotFoundException('Major not found');

		return mapToDomainMajor(major);
	}

	async create(major: Major): Promise<Major> {
		const majorData = {
			name: major.name,
			code: major.code,
			facultyName: major.facultyName,
			description: major.description,
			image: major.image,
			isActive: major.isActive,
			configuration: major.configuration,
		};

		const majorCreated = await new this.majorModel(majorData).save();
		return mapToDomainMajor(majorCreated);
	}

	async update(id: string, changes: Partial<Major>): Promise<Major> {
		const updateData = filterDefinedFields<Major>({
			name: changes.name,
			code: changes.code,
			facultyName: changes.facultyName,
			description: changes.description,
			image: changes.image,
			isActive: changes.isActive,
			configuration: changes.configuration,
		});

		const updated = await this.majorModel
			.findByIdAndUpdate(id, updateData, { new: true, runValidators: true })
			.lean();

		if (!updated) throw new NotFoundException('Major not found');

		return mapToDomainMajor(updated);
	}

	async softDelete(id: string): Promise<Major> {
		const existing = await this.majorModel.findById(id).lean();
		if (!existing) throw new NotFoundException('Major not found');
		if (!existing.isActive)
			throw new BadRequestException('Ya fue desactivada.');

		const updated = await this.majorModel
			.findByIdAndUpdate(
				id,
				{
					isActive: false,
					name: `${existing.name}_deleted_$`,
					code: `${existing.code}_deleted_$`,
				},
				{ new: true },
			)
			.lean();

		if (!updated) throw new NotFoundException('Major no encontrada.');

		return mapToDomainMajor(updated);
	}

	async existsByCode(code: string): Promise<boolean> {
		const found = await this.majorModel.findOne({ code }).lean();
		return !!found;
	}

	async findMajorsByStudent(
		userId: string,
	): Promise<Array<{ id: string; name: string }>> {
		// Buscar todos los progresos del estudiante
		const progresses = await this.progressModel
			.find({ userId }, { majorId: 1 })
			.lean();

		if (!progresses.length) return [];

		// Extraer majorIds
		const majorIds = [
			...new Set(progresses.map((progress) => progress.majorId.toString())),
		];

		// Buscar solo los majors activos
		const majors = await this.majorModel
			.find({ _id: { $in: majorIds }, isActive: true }, { _id: 1, name: 1 })
			.lean();

		// Devolver solo id y nombre para el dropdown
		return majors.map((m) => ({ id: m._id.toString(), name: m.name }));
	}
}
