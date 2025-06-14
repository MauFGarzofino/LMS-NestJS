import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Unit } from 'src/modules/courses/domain/entities/unit.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { UpdateUnitDto } from 'src/modules/courses/presentation/dtos/unit/update-unit.dto';

@Injectable()
export class UpdateUnitUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseServiceInterface,
		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: ProgramRepositoryInterface,
	) {}

	async execute(params: {
		programAcronym: string;
		courseSlug: string;
		unitSlug: string;
		dto: UpdateUnitDto;
	}): Promise<Unit> {
		const { programAcronym, courseSlug, unitSlug, dto } = params;

		const program = await this.programRepo.findByAcronym(programAcronym);
		if (!program) throw new NotFoundException('Programa académico no encontrado');

		const course = await this.courseRepo.findBySlugAndProgramId(courseSlug, program.id);
		if (!course) throw new NotFoundException('Curso no encontrado');

		const unit = course.units?.find((u) => u.slug === unitSlug);
		if (!unit) throw new NotFoundException('Unidad no encontrada');

		return this.courseRepo.updateUnit(course.id, unit._id!, {
			title: dto.title,
			description: dto.description,
			order: dto.order,
		});
	}
}
