import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import { Program } from 'src/modules/courses/domain/entities/program.entity';
import { ProgramType, StudyModality } from 'src/modules/courses/domain/enums/program.enum';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	ProgramRepositoryInterface,
	PROGRAMS_REPOSITORY,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { UpdateCourseDto } from 'src/modules/courses/presentation/dtos/course/update-course.dto';

@Injectable()
export class UpdateCourseUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,

		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: ProgramRepositoryInterface,
	) {}

	async execute(id: string, dto: UpdateCourseDto): Promise<Course> {
		let program: Program | null = null;

		// Si se cambia el programa, verificarlo
		if (dto.programId) {
			program = await this.programRepo.findById(dto.programId);
			if (!program) throw new BadRequestException('Programa académico no encontrado.');

			// Validaciones según el tipo
			if (program.programType === ProgramType.PREGRADO) {
				if (program.studyModality !== StudyModality.SEMESTRAL && program.studyModality !== StudyModality.ANUAL) {
					throw new BadRequestException('Programas de pregrado deben tener modalidad semestral o anual.');
				}
			}

			if (program.programType === ProgramType.POSGRADO) {
				if (program.studyModality !== StudyModality.MODULAR) {
					throw new BadRequestException('Programas de posgrado deben tener modalidad modular.');
				}
				if (!program.postgraduateLevel) {
					throw new BadRequestException('Nivel de posgrado no especificado.');
				}
			}
		}

		const changes: Partial<Course> = {
			name: dto.name,
			description: dto.description,
			image: dto.image,
			programId: dto.programId,
			teacherId: dto.teacherId,
			academicLevel: dto.academicLevel,
		};

		return this.repo.update(id, changes);
	}
}
