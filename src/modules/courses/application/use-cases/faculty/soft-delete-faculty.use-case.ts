import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Faculty } from 'src/modules/courses/domain/entities/faculty.entity';
import {
	FACULTY_REPOSITORY,
	FacultyRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/faculty-repository';

@Injectable()
export class SoftDeleteFacultyUseCase {
	constructor(
		@Inject(FACULTY_REPOSITORY)
		private readonly repo: FacultyRepositoryInterface,
	) {}

	async execute(id: string): Promise<Faculty> {
		const deleted = await this.repo.softDelete(id);
		if (!deleted) throw new NotFoundException('Facultad no encontrada o ya desactivada');
		return deleted;
	}
}
