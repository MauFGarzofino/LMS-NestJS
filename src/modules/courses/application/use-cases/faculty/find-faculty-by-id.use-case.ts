import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Faculty } from 'src/modules/courses/domain/entities/faculty.entity';
import {
	FACULTY_REPOSITORY,
	FacultyRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/faculty-repository';

@Injectable()
export class FindFacultyByIdUseCase {
	constructor(
		@Inject(FACULTY_REPOSITORY)
		private readonly repo: FacultyRepositoryInterface,
	) {}

	async execute(id: string): Promise<Faculty> {
		const faculty = await this.repo.findById(id);
		if (!faculty) throw new NotFoundException('Facultad no encontrada o desactivada');
		return faculty;
	}
}
