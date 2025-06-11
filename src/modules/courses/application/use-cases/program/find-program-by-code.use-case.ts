import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { Program } from 'src/modules/courses/domain/entities/program.entity';

@Injectable()
export class FindProgramByCodeUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly repo: ProgramRepositoryInterface,
	) {}

	async execute(code: string): Promise<Program> {
		const program = await this.repo.findByAcronym(code);

		if (!program) {
			throw new NotFoundException('Programa no encontrado.');
		}

		if (program.isActive === false) {
			throw new NotFoundException('Programa no encontrado o desactivado.');
		}

		return program;
	}
}
