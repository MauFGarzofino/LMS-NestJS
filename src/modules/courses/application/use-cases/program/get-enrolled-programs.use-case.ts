import { Injectable } from '@nestjs/common';
import { Inject } from '@nestjs/common';
import {
	ProgramRepositoryInterface,
	PROGRAMS_REPOSITORY,
} from 'src/modules/courses/domain/interfaces/program-repository';

@Injectable()
export class GetEnrolledProgramsUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly repo: ProgramRepositoryInterface,
	) {}

	async execute(userId: string): Promise<Array<{ id: string; name: string }>> {
		return this.repo.findProgramsByStudent(userId);
	}
}
