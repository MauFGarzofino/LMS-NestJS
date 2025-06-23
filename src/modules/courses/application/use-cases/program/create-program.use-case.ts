import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { Program } from 'src/modules/courses/domain/entities/program.entity';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { CreateProgramDto } from 'src/modules/courses/presentation/dtos/program/create-program.dto';

@Injectable()
export class CreateProgramUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly repo: ProgramRepositoryInterface,
	) {}

	async execute(dto: CreateProgramDto): Promise<Program> {
		if (dto.name.trim().length < 5) {
			throw new BadRequestException('El nombre del programa debe tener al menos 5 caracteres.');
		}

		const alreadyExists = await this.repo.existsByAcronym(dto.acronym);
		if (alreadyExists) {
			throw new BadRequestException(`Ya existe un programa con el acrónimo "${dto.acronym}".`);
		}

		const program = new Program({
			name: dto.name,
			acronym: dto.acronym,
			description: dto.description,
			headerImage: dto.headerImage,
			facultyId: dto.facultyId,
			isActive: true,
			programType: dto.programType,
			postgraduateLevel: dto.postgraduateLevel,
			studyModality: dto.studyModality,
			durationYears: dto.durationYears,
		});

		return this.repo.create(program);
	}
}
