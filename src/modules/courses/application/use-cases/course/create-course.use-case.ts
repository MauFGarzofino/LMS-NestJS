import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import { CourseRepositoryInterface } from 'src/modules/courses/domain/interfaces/course-repository';
import { CreateCourseDto } from 'src/modules/courses/presentation/dtos/course/create-course.dto';
import { EnrollmentCodeGenerator } from '../../enrollment-code-generator.service';
import { COURSES_REPOSITORY } from 'src/modules/courses/domain/interfaces/course-service.interface';

@Injectable()
export class CreateCourseUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseRepositoryInterface,
		private readonly codeGenerator: EnrollmentCodeGenerator,
	) {}

	async execute(dto: CreateCourseDto): Promise<Course> {
		if (dto.name.length < 5) {
			throw new BadRequestException(
				'El nombre del curso debe tener al menos 5 caracteres.',
			);
		}

		const course = new Course({
			name: dto.name,
			description: dto.description ?? '',
			image: dto.image ?? '',
			isActive: true, // default al crear
			majorId: dto.majorId,
			teacherId: dto.teacherId,
			units: [],
		});

		// Generar el código de inscripción
		const enrollmentCode = this.codeGenerator.generate();

		return this.repo.create(course, enrollmentCode);
	}
}
