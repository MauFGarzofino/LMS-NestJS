import { Injectable, NotFoundException } from '@nestjs/common';
import { Inject } from '@nestjs/common';
import { IProgramsRepository, PROGRAMS_REPOSITORY } from '../domain/program-repository';

@Injectable()
export class GetEnrolledProgramsUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly repo: IProgramsRepository,
	) {}

	async execute(userId: string): Promise<Array<{ acronym: string; name: string }>> {
		const programs = await this.repo.findProgramsByStudent(userId);

		if (!programs.length) {
			throw new NotFoundException('El estudiante no está inscrito a ningún programa');
		}

		return programs;
	}
}
