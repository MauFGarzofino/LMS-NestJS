import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Faculty } from 'src/modules/courses/domain/entities/faculty.entity';
import {
	FACULTY_REPOSITORY,
	FacultyRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/faculty-repository';
import { UpdateFacultyDto } from 'src/modules/courses/presentation/dtos/faculty/update-faculty.dto';

@Injectable()
export class UpdateFacultyUseCase {
	constructor(
		@Inject(FACULTY_REPOSITORY)
		private readonly repo: FacultyRepositoryInterface,
	) {}

	async execute(id: string, dto: UpdateFacultyDto): Promise<Faculty> {
		const updated = await this.repo.update(id, dto);
		if (!updated) throw new NotFoundException('Facultad no encontrada o desactivada');
		return updated;
	}
}
