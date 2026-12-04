import { Inject, Injectable } from '@nestjs/common';
import { FACULTY_REPOSITORY, IFacultyRepository } from '../domain/faculty-repository';


@Injectable()
export class FindAllFacultiesUseCase {
	constructor(
		@Inject(FACULTY_REPOSITORY)
		private readonly repo: IFacultyRepository,
	) {}

	async execute({ page, limit }: { page: number; limit: number }): Promise<any>{
		return this.repo.findAll({ page, limit });
	}
}
