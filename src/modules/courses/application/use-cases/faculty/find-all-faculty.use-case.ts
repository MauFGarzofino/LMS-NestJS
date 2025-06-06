import { Inject, Injectable } from '@nestjs/common';
import {
	FACULTY_REPOSITORY,
	FacultyRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/faculty-repository';

@Injectable()
export class FindAllFacultiesUseCase {
	constructor(
		@Inject(FACULTY_REPOSITORY)
		private readonly repo: FacultyRepositoryInterface,
	) {}

	async execute({ page, limit }: { page: number; limit: number }): Promise<any>{
		return this.repo.findAll({ page, limit });
	}
}
