import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IProgramsRepository, PROGRAMS_REPOSITORY } from '../domain/program-repository';
import { Program } from '../domain/program.entity';
@Injectable()
export class FindProgramByCodeUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly repo: IProgramsRepository,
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
