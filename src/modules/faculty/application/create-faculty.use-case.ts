import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { FACULTY_REPOSITORY, IFacultyRepository } from '../domain/faculty-repository';
import { Faculty } from '../domain/faculty.entity';
import { CreateFacultyDto } from '../presentation/dtos/create-faculty.dto';

@Injectable()
export class CreateFacultyUseCase {
	constructor(
		@Inject(FACULTY_REPOSITORY)
		private readonly repo: IFacultyRepository,
	) {}

	async execute(dto: CreateFacultyDto): Promise<Faculty> {
		const exists = await this.repo.existsByShortName(dto.shortName);
		if (exists) {
			throw new BadRequestException('Ya existe una facultad con ese nombre corto');
		}

		const faculty = new Faculty({
			name: dto.name,
			shortName: dto.shortName,
			shieldImage: dto.shieldImage,
			isActive: true,
		});

		return this.repo.create(faculty);
	}
}
