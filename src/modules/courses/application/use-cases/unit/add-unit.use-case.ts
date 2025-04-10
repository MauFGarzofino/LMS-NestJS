import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import { Unit } from 'src/modules/courses/domain/entities/unit.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import { CreateUnitDto } from 'src/modules/courses/presentation/dtos/unit/create-unit.dto';

@Injectable()
export class AddUnitUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
	) {}

	async execute(courseId: string, dto: CreateUnitDto): Promise<Course> {
		const course = await this.repo.findById(courseId);
		if (!course) throw new NotFoundException('Curso no encontrado.');

		const existingUnits = course.units ?? [];

		// Cáculo de orden
		const order = existingUnits.length + 1;

		// Cálculo de requisitos
		const requirements =
			order === 1 ? [] : Array.from({ length: order - 1 }, (_, i) => i + 1);

		const unit = new Unit({
			title: dto.title,
			description: dto.description,
			order,
			requirements,
			topics: [],
		});

		return this.repo.addUnit(courseId, unit);
	}
}
