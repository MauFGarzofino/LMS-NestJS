import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { Subtopic } from 'src/modules/courses/domain/entities/subtopic.entity';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	ProgramRepositoryInterface,
	PROGRAMS_REPOSITORY,
} from 'src/modules/courses/domain/interfaces/program-repository';

@Injectable()
export class RemoveSubtopicUseCase {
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
		topicSlug: string;
		subtopicSlug: string;
	}): Promise<Subtopic> {
		const { programAcronym, courseSlug, unitSlug, topicSlug, subtopicSlug } = params;

		const program = await this.programRepo.findByAcronym(programAcronym);
		if (!program) throw new NotFoundException('Programa académico no encontrado');

		const course = await this.courseRepo.findBySlugAndProgramId(courseSlug, program.id);
		if (!course) throw new NotFoundException('Curso no encontrado');

		const unit = course.units?.find((u) => u.slug === unitSlug);
		if (!unit) throw new NotFoundException('Unidad no encontrada');

		const topic = unit.topics?.find((t) => t.slug === topicSlug);
		if (!topic) throw new NotFoundException('Tópico no encontrado');

		const subtopicIndex = topic.subtopics?.findIndex((s) => s.slug === subtopicSlug);
		if (subtopicIndex === -1 || subtopicIndex === undefined) {
			throw new NotFoundException('Subtópico no encontrado');
		}

		return await this.courseRepo.removeSubtopic(course.id, unit._id!, topic._id!, subtopicIndex);
	}
}
