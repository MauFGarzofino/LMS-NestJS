import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Unit } from 'src/modules/courses/domain/entities/unit.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import { CreateUnitDto } from 'src/modules/courses/presentation/dtos/unit/create-unit.dto';
import { IProgramsRepository, PROGRAMS_REPOSITORY } from 'src/modules/program/domain/program-repository';
import { generateSlug } from 'src/utils/middleware/generate-slug.middleware';

@Injectable()
export class AddUnitUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: IProgramsRepository,
	) {}

	async execute(params: { programAcronym: string; courseSlug: string; dto: CreateUnitDto }): Promise<Unit> {
		const { programAcronym, courseSlug, dto } = params;

		const program = await this.programRepo.findByAcronym(programAcronym);
		if (!program) throw new NotFoundException('Programa académico no encontrado');

		const course = await this.repo.findBySlugAndProgramId(courseSlug, program.id);
		if (!course) throw new NotFoundException('Curso no encontrado');

		const existingUnits = course.units ?? [];

		const baseSlug = generateSlug(dto.title);
		const slugExists = existingUnits.some((u) => u.slug === baseSlug);

		if (slugExists) {
			throw new BadRequestException(`Ya existe una unidad con el slug "${baseSlug}" en este curso.`);
		}

		const order = existingUnits.length + 1;

		const unit = {
			slug: baseSlug,
			title: dto.title,
			description: dto.description,
			order,
			topics: [],
		};

		return this.repo.addUnit(course.id, unit);
	}
}
