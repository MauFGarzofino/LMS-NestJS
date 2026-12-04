import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FACULTY_REPOSITORY, IFacultyRepository } from '../domain/faculty-repository';
import { Faculty } from '../domain/faculty.entity';
import { UpdateFacultyDto } from '../presentation/dtos/update-faculty.dto';

@Injectable()
export class UpdateFacultyUseCase {
	constructor(
		@Inject(FACULTY_REPOSITORY)
		private readonly repo: IFacultyRepository,
	) {}

	async execute(id: string, dto: UpdateFacultyDto): Promise<Faculty> {
		const updated = await this.repo.update(id, dto);
		if (!updated) throw new NotFoundException('Facultad no encontrada o desactivada');
		return updated;
	}
}
