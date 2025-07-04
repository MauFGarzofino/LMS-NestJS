import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FACULTY_REPOSITORY, IFacultyRepository } from '../domain/faculty-repository';
import { Faculty } from '../domain/faculty.entity';


@Injectable()
export class FindFacultyByIdUseCase {
	constructor(
		@Inject(FACULTY_REPOSITORY)
		private readonly repo: IFacultyRepository,
	) {}

	async execute(id: string): Promise<Faculty> {
		const faculty = await this.repo.findByShortName(id);
		if (!faculty) throw new NotFoundException('Facultad no encontrada o desactivada');
		return faculty;
	}
}
