import { Injectable, Inject } from '@nestjs/common';
import { IProgramsRepository, PROGRAMS_REPOSITORY } from '../domain/program-repository';

@Injectable()
export class GetProgramOptionsUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly repo: IProgramsRepository,
	) {}

	async execute(): Promise<Array<{ acronym: string; name: string }>> {
		return this.repo.findAllOptions();
	}
}
