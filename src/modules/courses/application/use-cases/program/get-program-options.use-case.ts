import { Injectable, Inject } from '@nestjs/common';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';

@Injectable()
export class GetProgramOptionsUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly repo: ProgramRepositoryInterface,
	) {}

	async execute(): Promise<Array<{ acronym: string; name: string }>> {
		return this.repo.findAllOptions();
	}
}
