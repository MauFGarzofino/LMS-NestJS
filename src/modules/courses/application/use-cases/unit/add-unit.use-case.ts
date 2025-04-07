import { Inject, Injectable } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import { Unit } from 'src/modules/courses/domain/entities/unit.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-repository';
import { CreateUnitDto } from 'src/modules/courses/presentation/dtos/unit/create-unit.dto';

@Injectable()
export class AddUnitUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
	) {}

	async execute(courseId: string, dto: CreateUnitDto): Promise<Course> {
		const unit = new Unit({
			title: dto.title,
			description: dto.description,
			order: dto.order,
			topics: [], 
		});

		return this.repo.addUnit(courseId, unit);
	}
}
