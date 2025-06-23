import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { Faculty } from 'src/modules/courses/domain/entities/faculty.entity';
import {
	FACULTY_REPOSITORY,
	FacultyRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/faculty-repository';
import { CreateFacultyDto } from 'src/modules/courses/presentation/dtos/faculty/create-faculty.dto';

@Injectable()
export class CreateFacultyUseCase {
	constructor(
		@Inject(FACULTY_REPOSITORY)
		private readonly repo: FacultyRepositoryInterface,
	) {}

	async execute(dto: CreateFacultyDto): Promise<Faculty> {
		const exists = await this.repo.existsByShortName(dto.shortName);
		if (exists) {
			throw new BadRequestException('Ya existe una facultad con ese nombre corto');
		}

		const faculty = new Faculty({
			name: dto.name,
			shortName: dto.shortName,
			shieldUrl: dto.shieldUrl,
			isActive: true,
		});

		return this.repo.create(faculty);
	}
}
