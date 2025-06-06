import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { Program } from 'src/modules/courses/domain/entities/program.entity';

@Injectable()
export class FindProgramByIdUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly repo: ProgramRepositoryInterface,
	) {}

	async execute(id: string): Promise<Program> {
		const program = await this.repo.findById(id);

		if (program.isActive === false) {
			throw new NotFoundException('Programa no encontrado o desactivada.');
		}

		return program;
	}
}
