import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FACULTY_REPOSITORY, IFacultyRepository } from '../domain/faculty-repository';
import { Faculty } from '../domain/faculty.entity';

@Injectable()
export class SoftDeleteFacultyUseCase {
	constructor(
		@Inject(FACULTY_REPOSITORY)
		private readonly repo: IFacultyRepository,
	) {}

	async execute(id: string): Promise<Faculty> {
		const deleted = await this.repo.softDelete(id);
		if (!deleted) throw new NotFoundException('Facultad no encontrada o ya desactivada');
		return deleted;
	}
}
