import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { Program } from 'src/modules/courses/domain/entities/program.entity';

@Injectable()
export class SoftDeleteProgramUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly repo: ProgramRepositoryInterface,
	) {}

	async execute(id: string): Promise<Program> {
		const program = await this.repo.findById(id);

		if (!program.isActive) {
			throw new BadRequestException('El programa ya está desactivada.');
		}

		return this.repo.softDelete(id);
	}
}
