import { Inject, Injectable } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-repository';
import { UpdateCourseDto } from 'src/modules/courses/presentation/dtos/course/update-course.dto';

@Injectable()
export class UpdateCourseUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
	) {}

	async execute(id: string, dto: UpdateCourseDto): Promise<Course> {
		const changes: Partial<Course> = {
			name: dto.name,
			description: dto.description,
			image: dto.image,
			majorId: dto.majorId,
		};

		console.log('Changes:', changes);

		return this.repo.update(id, changes);
	}
}
