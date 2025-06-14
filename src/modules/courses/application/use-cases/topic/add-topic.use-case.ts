import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Topic } from 'src/modules/courses/domain/entities/topic.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { CreateTopicDto } from 'src/modules/courses/presentation/dtos/topic/create-topic.dto';

@Injectable()
export class AddTopicUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: ProgramRepositoryInterface,

		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseServiceInterface,
	) {}

	async execute(params: {
		programAcronym: string;
		courseSlug: string;
		unitSlug: string;
		dto: CreateTopicDto;
	}): Promise<Topic> {
		const { programAcronym, courseSlug, unitSlug, dto } = params;

		const program = await this.programRepo.findByAcronym(programAcronym);
		if (!program) throw new NotFoundException('Programa académico no encontrado');

		const course = await this.courseRepo.findBySlugAndProgramId(courseSlug, program.id);
		if (!course) throw new NotFoundException('Curso no encontrado');

		const unit = course.units?.find((u) => u.slug === unitSlug);
		if (!unit) throw new NotFoundException('Unidad no encontrada');

		// Se vacían los subtópicos
		const topic = new Topic({
			title: dto.title,
			description: dto.description,
			subtopics: [],
		});

		return this.courseRepo.addTopic(course.id, unit._id!, topic);
	}
}
