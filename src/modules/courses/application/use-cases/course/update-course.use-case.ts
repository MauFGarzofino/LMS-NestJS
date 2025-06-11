import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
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
import { generateSlug } from 'src/utils/middleware/generate-slug.middleware';

@Injectable()
export class UpdateCourseUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,

		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepository: ProgramRepositoryInterface,
	) {}

	async execute(params: { slug: string; programAcronym: string; dto: UpdateCourseDto }): Promise<Course> {
		const { slug, programAcronym, dto } = params;

		const currentProgram = await this.programRepository.findByAcronym(programAcronym);
		if (!currentProgram) {
			throw new NotFoundException(`Programa '${programAcronym}' no encontrado`);
		}

		// Buscar el curso por slug y programa actual
		const existingCourse = await this.repo.findBySlugAndProgramId(slug, currentProgram.id);
		if (!existingCourse) {
			throw new NotFoundException('Curso no encontrado con el slug y acrónimo proporcionados');
		}

		let newProgram: Program | null = null;

		// Validar si se desea cambiar el programa del curso
		if (dto.programAcronym && dto.programAcronym !== programAcronym) {
			console.log('Cambiando de programa');
			newProgram = await this.programRepository.findByAcronym(dto.programAcronym);
			if (!newProgram) throw new NotFoundException('Programa destino no encontrado');

			if (
				newProgram.programType === ProgramType.PREGRADO &&
				![StudyModality.SEMESTRAL, StudyModality.ANUAL].includes(newProgram.studyModality)
			) {
				throw new BadRequestException('Programas de pregrado deben tener modalidad semestral o anual.');
			}

			if (newProgram.programType === ProgramType.POSGRADO) {
				if (newProgram.studyModality !== StudyModality.MODULAR)
					throw new BadRequestException('Programas de posgrado deben tener modalidad modular.');
				if (!newProgram.postgraduateLevel) throw new BadRequestException('Nivel de posgrado no especificado.');
			}
		}

		const changes: Partial<Course> = {};

		if (dto.name) {
			changes.name = dto.name;
			changes.slug = generateSlug(dto.name);
			console.log('Nuevo slug generado:', changes.slug);
		}

		if (dto.description !== undefined) changes.description = dto.description;
		if (dto.image !== undefined) changes.image = dto.image;
		if (dto.teacherId !== undefined) changes.teacherId = dto.teacherId;
		if (dto.academicLevel !== undefined) changes.academicLevel = dto.academicLevel;
		if (dto.academicPeriod !== undefined) changes.academicPeriod = dto.academicPeriod;
		if (dto.evaluationCriteria !== undefined) changes.evaluationCriteria = dto.evaluationCriteria;

		if (newProgram) {
			changes.programId = newProgram.id;
		}

		return this.repo.update(existingCourse.id, changes);
	}
}
