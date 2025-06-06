import { Inject, Injectable } from '@nestjs/common';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { Program } from 'src/modules/courses/domain/entities/program.entity';

@Injectable()
export class FindAllProgramsUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly repo: ProgramRepositoryInterface,
	) {}

	async execute(params: { page: number; limit: number }): Promise<{
		results: Program[];
		totalCount: number;
	}> {
		return this.repo.findAll(params);
	}
}
