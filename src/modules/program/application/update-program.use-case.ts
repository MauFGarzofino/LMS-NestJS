import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IProgramsRepository, PROGRAMS_REPOSITORY } from '../domain/program-repository';
import { Program } from '../domain/program.entity';
import { UpdateProgramDto } from '../presentation/dtos/update-program.dto';
import { FACULTY_REPOSITORY, IFacultyRepository } from 'src/modules/faculty/domain/faculty-repository';

@Injectable()
export class UpdateProgramUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly repo: IProgramsRepository,

		@Inject(FACULTY_REPOSITORY)
		private readonly facultyRepo: IFacultyRepository,
	) { }

	async execute(code: string, dto: UpdateProgramDto): Promise<Program> {
		const partial: Partial<Program> = {
			name: dto.name,
			acronym: dto.acronym,
			description: dto.description,
			headerImage: dto.headerImage,
			programType: dto.programType,
			postgraduateLevel: dto.postgraduateLevel,
			studyModality: dto.studyModality,
			durationYears: dto.durationYears,
			durationMonths: dto.durationMonths,
		};

		if (dto.facultyShortName) {
			const faculty = await this.facultyRepo.findByShortName(dto.facultyShortName);
			if (!faculty) throw new NotFoundException('Facultad no encontrada con ese shortName');
			partial.facultyId = faculty.id;
		}

		const updated = await this.repo.update(code, partial);
		if (!updated) throw new NotFoundException('Programa no encontrado');

		return updated;
	}
}
