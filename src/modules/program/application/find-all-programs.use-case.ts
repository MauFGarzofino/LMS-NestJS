import { Inject, Injectable } from '@nestjs/common';
import { IProgramsRepository, PROGRAMS_REPOSITORY } from '../domain/program-repository';
import { Program } from '../domain/program.entity';

@Injectable()
export class FindAllProgramsUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly repo: IProgramsRepository,
	) {}

	async execute(params: { page: number; limit: number }): Promise<{
		results: Program[];
		totalCount: number;
	}> {
		return this.repo.findAll(params);
	}
}
