import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
	MAJORS_REPOSITORY,
	MajorServiceInterface,
} from '../../../domain/interfaces/major-repository';
import { Major } from '../../../domain/entities/major.entity';

@Injectable()
export class FindMajorByIdUseCase {
	constructor(
		@Inject(MAJORS_REPOSITORY)
		private readonly repo: MajorServiceInterface,
	) {}

	async execute(id: string): Promise<Major> {
		const major = await this.repo.findById(id);

		if (major.isActive === false) {
			throw new NotFoundException('Carrera no encontrada o desactivada.');
		}

		return major;
	}
}
