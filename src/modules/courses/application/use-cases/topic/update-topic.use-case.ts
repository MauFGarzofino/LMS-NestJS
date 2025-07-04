import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Topic } from 'src/modules/courses/domain/entities/topic.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';

import { UpdateTopicDto } from 'src/modules/courses/presentation/dtos/topic/update-topic.dto';
import { IProgramsRepository, PROGRAMS_REPOSITORY } from 'src/modules/program/domain/program-repository';

@Injectable()
export class UpdateTopicUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: IProgramsRepository,

		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseServiceInterface,
	) {}

	async execute(params: {
		programAcronym: string;
		courseSlug: string;
		unitSlug: string;
		topicSlug: string;
		dto: UpdateTopicDto;
	}): Promise<Topic> {
		const { programAcronym, courseSlug, unitSlug, topicSlug, dto } = params;

		const program = await this.programRepo.findByAcronym(programAcronym);
		if (!program) throw new NotFoundException('Programa académico no encontrado');

		const course = await this.courseRepo.findBySlugAndProgramId(courseSlug, program.id);
		if (!course) throw new NotFoundException('Curso no encontrado');

		const unit = course.units?.find((u) => u.slug === unitSlug);
		if (!unit) throw new NotFoundException('Unidad no encontrada');

		const topic = unit.topics?.find((t) => t.slug === topicSlug);
		if (!topic) throw new NotFoundException('Tópico no encontrado');

		return this.courseRepo.updateTopic(course.id, unit.id!, topic.id!, {
			title: dto.title,
			description: dto.description,
			order: dto.order,
		});
	}
}
