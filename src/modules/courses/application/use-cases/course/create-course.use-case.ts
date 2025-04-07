import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-repository';
import { CreateCourseDto } from 'src/modules/courses/presentation/dtos/course/create-course.dto';

@Injectable()
export class CreateCourseUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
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
			enrollmentCode: dto.enrollmentCode,
			isActive: true, // default al crear
			majorId: dto.majorId,
			majorName: dto.majorName ?? '', // opcional
			teacherId: dto.teacherId,
			units: [],
		});

		return this.repo.create(course);
	}
}
