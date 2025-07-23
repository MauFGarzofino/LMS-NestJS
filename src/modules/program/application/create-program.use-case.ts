import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IProgramsRepository, PROGRAMS_REPOSITORY } from '../domain/program-repository';
import { Program } from '../domain/program.entity';
import { CreateProgramDto } from '../presentation/dtos/create-program.dto';
import { FACULTY_REPOSITORY, IFacultyRepository } from 'src/modules/faculty/domain/faculty-repository';

@Injectable()
export class CreateProgramUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly repo: IProgramsRepository,

		@Inject(FACULTY_REPOSITORY)
		private readonly facultyRepo: IFacultyRepository,
	) {}

	async execute(dto: CreateProgramDto): Promise<Program> {
		if (dto.name.trim().length < 5) {
			throw new BadRequestException('El nombre del programa debe tener al menos 5 caracteres.');
		}

		const alreadyExists = await this.repo.existsByAcronym(dto.acronym);
		if (alreadyExists) {
			throw new BadRequestException(`Ya existe un programa con el acrónimo "${dto.acronym}".`);
		}

		const faculty = await this.facultyRepo.findByShortName(dto.facultyShortName);
		if (!faculty) {
			throw new NotFoundException('Facultad no encontrada con el shortName proporcionado.');
		}

		const program = new Program({
			name: dto.name,
			acronym: dto.acronym,
			description: dto.description,
			headerImage: dto.headerImage,
			facultyId: faculty.id,
			isActive: true,
			programType: dto.programType,
			postgraduateLevel: dto.postgraduateLevel,
			studyModality: dto.studyModality,
			durationYears: dto.durationYears,
			durationMonths: dto.durationMonths,
		});

		return this.repo.create(program);
	}
}

