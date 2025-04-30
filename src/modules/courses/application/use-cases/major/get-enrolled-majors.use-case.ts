import { Injectable } from '@nestjs/common';
import { Inject } from '@nestjs/common';
import {
	MajorServiceInterface,
	MAJORS_REPOSITORY,
} from 'src/modules/courses/domain/interfaces/major-repository';

@Injectable()
export class GetEnrolledMajorsUseCase {
	constructor(
		@Inject(MAJORS_REPOSITORY)
		private readonly repo: MajorServiceInterface,
	) {}

	async execute(userId: string): Promise<Array<{ id: string; name: string }>> {
		return this.repo.findMajorsByStudent(userId);
	}
}
