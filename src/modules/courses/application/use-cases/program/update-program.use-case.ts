import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { Program } from 'src/modules/courses/domain/entities/program.entity';
import { UpdateProgramDto } from 'src/modules/courses/presentation/dtos/program/update-program.dto';

@Injectable()
export class UpdateProgramUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly repo: ProgramRepositoryInterface,
	) {}

	async execute(code: string, dto: UpdateProgramDto): Promise<Program> {
		const partial: Partial<Program> = {
			name: dto.name,
			acronym: dto.acronym,
			description: dto.description,
			headerImage: dto.headerImage,
			programType: dto.programType,
			postgraduateLevel: dto.postgraduateLevel,
			studyModality: dto.studyModality,
			facultyId: dto.facultyId,
		};

		const updated = await this.repo.update(code, partial);
		if (!updated) throw new NotFoundException('Programa no encontrado');

		return updated;
	}
}
