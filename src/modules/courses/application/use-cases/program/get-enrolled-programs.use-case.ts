import { Injectable, NotFoundException } from '@nestjs/common';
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

	async execute(userId: string): Promise<Array<{ acronym: string; name: string }>> {
		const programs = await this.repo.findProgramsByStudent(userId);

		if (!programs.length) {
			throw new NotFoundException('El estudiante no está inscrito a ningún programa');
		}

		return programs;
	}
}
