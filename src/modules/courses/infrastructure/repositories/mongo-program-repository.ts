import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Program } from '../../domain/entities/program.entity';
import { ProgramRepositoryInterface } from '../../domain/interfaces/program-repository';
import { ProgramModel } from '../schemas/program.schema';
import { mapToDomainProgram } from '../mappers/program.mapper';
import { filterDefinedFields } from 'src/utils/filter-defined-fileds';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { Progress } from 'src/modules/progress/domain/entities/progress.entity';
import { ProgressModel } from 'src/modules/progress/infrastructure/schemas/progress.schema';
import { Types } from 'mongoose';

@Injectable()
export class MongoProgramRepository implements ProgramRepositoryInterface {
	constructor(
		@InjectModel(Program.name)
		private readonly programModel: ProgramModel,

		@InjectModel(Progress.name)
		private readonly progressModel: ProgressModel,
	) {}
	async findAll({ page, limit }: { page: number; limit: number }): Promise<PaginationResult<Program>> {
		const query = { isActive: true };

		const [results, totalCount] = await Promise.all([
			this.programModel
				.find(query)
				.skip((page - 1) * limit)
				.limit(limit)
				.lean()
				.then((docs) => docs.map(mapToDomainProgram)),

			this.programModel.countDocuments(query),
		]);

		return { results, totalCount };
	}

	async findById(slug: string): Promise<Program> {
		const program = await this.programModel.findOne({ slug }).lean();
		if (!program) throw new NotFoundException('Programa no encontrado');
		return mapToDomainProgram(program);
	}

	async create(program: Program): Promise<Program> {
		const programData = {
			name: program.name,
			acronym: program.acronym,
			description: program.description,
			image: program.image,
			isActive: program.isActive,
			facultyId: new Types.ObjectId(program.facultyId),
			programType: program.programType,
			postgraduateLevel: program.postgraduateLevel,
			studyModality: program.studyModality,
		};

		const majorCreated = await new this.programModel(programData).save();
		return mapToDomainProgram(majorCreated);
	}

	async update(acronym: string, changes: Partial<Program>): Promise<Program> {
		const updateData: any = filterDefinedFields({
			name: changes.name,
			acronym: changes.acronym,
			description: changes.description,
			image: changes.image,
			isActive: changes.isActive,
			programType: changes.programType,
			postgraduateLevel: changes.postgraduateLevel,
			studyModality: changes.studyModality,
		});

		if (changes.facultyId) {
			updateData.facultyId = new Types.ObjectId(changes.facultyId);
		}

		const updated = await this.programModel
			.findOneAndUpdate({ acronym }, updateData, {
				new: true,
				runValidators: true,
			})
			.lean();

		if (!updated) throw new NotFoundException('Programa no encontrado');

		return mapToDomainProgram(updated);
	}

	async softDelete(acronym: string): Promise<Program> {
		const existing = await this.programModel.findOne({ acronym }).lean();
		if (!existing) throw new NotFoundException('Programa no encontrado');
		if (!existing.isActive) throw new BadRequestException('Ya fue desactivado');

		const updated = await this.programModel
			.findOneAndUpdate(
				{ acronym },
				{
					isActive: false,
					name: `${existing.name}_deleted_$`,
					acronym: `${existing.acronym}_deleted_$`,
				},
				{ new: true },
			)
			.lean();

		if (!updated) throw new NotFoundException('No se pudo desactivar el programa.');

		return mapToDomainProgram(updated);
	}

	async findProgramsByStudent(userId: string): Promise<Array<{ id: string; name: string }>> {
		// Buscar todos los progresos del estudiante
		const progresses = await this.progressModel.find({ userId }, { programId: 1 }).lean();

		if (!progresses.length) return [];

		// Extraer programIds
		const programIds = [...new Set(progresses.map((progress) => progress.programId.toString()))];

		// Buscar solo los programas activos
		const programs = await this.programModel
			.find({ _id: { $in: programIds }, isActive: true }, { _id: 1, name: 1 })
			.lean();

		// Devolver solo id y nombre para el dropdown
		return programs.map((m) => ({ id: m._id.toString(), name: m.name }));
	}

	async findAllOptions(): Promise<Array<{ acronym: string; name: string }>> {
		const programs = await this.programModel.find({}, { acronym: 1, name: 1 }).lean();
		return programs.map((p) => ({ acronym: p.acronym, name: p.name }));
	}

	async existsByAcronym(code: string): Promise<boolean> {
		const found = await this.programModel.findOne({ code }).lean();
		return !!found;
	}

	async findByAcronym(acronym: string): Promise<Program | null> {
		const result = await this.programModel.findOne({ acronym, isActive: true }).lean();
		console.log(result);
		if (!result) return null;

		const domain = new Program({
			...result,
			id: result._id.toString(),
			facultyId: result.facultyId?.toString(),
		});
		return domain;
	}
}
