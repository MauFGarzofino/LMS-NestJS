import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import { CourseRepositoryInterface } from 'src/modules/courses/domain/interfaces/course-repository';
import { CreateCourseDto } from 'src/modules/courses/presentation/dtos/course/create-course.dto';
import { EnrollmentCodeGenerator } from '../../enrollment-code-generator.service';
import { COURSES_REPOSITORY } from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	ProgramRepositoryInterface,
	PROGRAMS_REPOSITORY,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { ProgramType, StudyModality } from 'src/modules/courses/domain/enums/program.enum';
import { generateSlug } from 'src/utils/middleware/generate-slug.middleware';
import { UserRepository, USERS_REPOSITORY } from 'src/modules/users/domain/user-repository';
import { ObjectId } from 'mongoose';

@Injectable()
export class CreateCourseUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseRepositoryInterface,
		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepository: ProgramRepositoryInterface,
		private readonly codeGenerator: EnrollmentCodeGenerator,

		@Inject(USERS_REPOSITORY)
		private readonly userRepository: UserRepository,
	) {}

	async execute(dto: CreateCourseDto): Promise<Course> {
		if (dto.name.length < 5) {
			throw new BadRequestException('El nombre del curso debe tener al menos 5 caracteres.');
		}

		const program = await this.programRepository.findByAcronym(dto.programAcronym);
		if (!program) {
			throw new NotFoundException('Programa no encontrado');
		}

		// Validaciones según tipo de programa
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
				throw new BadRequestException('Debe especificarse el nivel del programa de posgrado.');
			}
		}

		let validatedTeacherId: string | undefined = undefined;

		if (dto.teacherId) {
			const teacher = await this.userRepository.findOne(dto.teacherId);
			if (!teacher) {
				throw new NotFoundException('Docente no encontrado');
			}
			if (!teacher.roles.includes('teacher')) {
				throw new BadRequestException('El usuario no tiene rol de docente');
			}
			validatedTeacherId = teacher.id;
		}

		const slug = generateSlug(dto.name);

		const course = new Course({
			programId: program.id,
			teacherId: validatedTeacherId,
			units: [],
			name: dto.name,
			slug,
			description: dto.description ?? '',
			image: dto.image ?? '',
			isActive: true,
			academicLevel: dto.academicLevel,
			academicPeriod: dto.academicPeriod,
			evaluationCriteria: dto.evaluationCriteria,
		});

		const enrollmentCode = this.codeGenerator.generate();

		return this.repo.create(course, enrollmentCode);
	}
}
