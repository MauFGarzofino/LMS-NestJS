import { Inject, Injectable } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-repository';

@Injectable()
export class FindPublicCoursesUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
	) {}

	async execute(): Promise<Pick<Course, 'name' | 'description' | 'image'>[]> {
		return this.repo.findPublicBasicInfo();
	}
}
