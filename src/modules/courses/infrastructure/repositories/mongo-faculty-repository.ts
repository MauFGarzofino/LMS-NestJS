import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { filterDefinedFields } from 'src/utils/filter-defined-fileds';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { Faculty } from '../../domain/entities/faculty.entity';
import { FacultyRepositoryInterface } from '../../domain/interfaces/faculty-repository';
import { FacultyModel } from '../schemas/faculty.schema';
import { mapToDomainFaculty } from '../mappers/faculty.mapper';

Injectable();
export class MongoFacultyRepository implements FacultyRepositoryInterface {
	constructor(
		@InjectModel('Faculty')
		private readonly facultyModel: FacultyModel,
	) {}

	async findAll({ page, limit }: { page: number; limit: number }): Promise<PaginationResult<Faculty>> {
		const query = { isActive: true };

		const [results, totalCount] = await Promise.all([
			this.facultyModel
				.find(query)
				.skip((page - 1) * limit)
				.limit(limit)
				.sort({ createdAt: -1 })
				.lean(),
			this.facultyModel.countDocuments(query),
		]);

		return {
			results: results.map(mapToDomainFaculty),
			totalCount,
		};
	}

	async findById(id: string): Promise<Faculty> {
		const doc = await this.facultyModel.findById(id).lean();
		if (!doc) throw new NotFoundException('Faculty not found');
		return mapToDomainFaculty(doc);
	}

	async create(faculty: Faculty): Promise<Faculty> {
		const created = await new this.facultyModel({
			name: faculty.name,
			shortName: faculty.shortName,
			shieldUrl: faculty.shieldUrl,
			isActive: faculty.isActive ?? true,
		}).save();

		return mapToDomainFaculty(created);
	}

	async update(id: string, faculty: Partial<Faculty>): Promise<Faculty> {
		const updateData = filterDefinedFields<Faculty>({
			name: faculty.name,
			shortName: faculty.shortName,
			shieldUrl: faculty.shieldUrl,
			isActive: faculty.isActive,
		});

		const updated = await this.facultyModel
			.findByIdAndUpdate(id, updateData, { new: true, runValidators: true })
			.lean();

		if (!updated) throw new NotFoundException('Faculty not found');
		return mapToDomainFaculty(updated);
	}

	async softDelete(id: string): Promise<Faculty> {
		const updated = await this.facultyModel.findByIdAndUpdate(id, { isActive: false }, { new: true }).lean();

		if (!updated) throw new NotFoundException('Faculty not found');
		return mapToDomainFaculty(updated);
	}

	async existsByShortName(shortName: string): Promise<boolean> {
		const exists = await this.facultyModel.exists({ shortName });
		return !!exists;
	}
}
