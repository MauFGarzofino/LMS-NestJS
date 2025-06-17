import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CourseRepositoryInterface } from 'src/modules/courses/domain/interfaces/course-repository';
import { COURSES_REPOSITORY } from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { Progress } from 'src/modules/progress/domain/entities/progress.entity';
import {
	PROGRESS_REPOSITORY,
	ProgressRepositoryInterface,
} from 'src/modules/progress/domain/interfaces/progress-repository';

@Injectable()
export class GetProgressByUserAndCourseUseCase {
	constructor(
		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressRepositoryInterface,

		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseRepositoryInterface,

		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: ProgramRepositoryInterface,
	) {}

	async execute(userId: string, programAcronym: string, courseSlug: string): Promise<Progress> {
		const program = await this.programRepo.findByAcronym(programAcronym);
		if (!program) throw new NotFoundException('Programa académico no encontrado');

		const course = await this.courseRepo.findBySlugAndProgramId(courseSlug, program.id);
		if (!course) throw new NotFoundException('Curso no encontrado');

		const progress = await this.progressRepo.getProgressByUserAndCourse(userId, course.id);
		if (!progress) {
			throw new NotFoundException('No se encontró el progreso del curso para este estudiante.');
		}

		let hasChanges = false;

		if (course.units) {
			for (const unit of course.units) {
				let unitProgress = progress.units.find((u) => u.unitId === unit.id);
				if (!unitProgress) {
					unitProgress = {
						unitId: unit.id,
						unitSlug: unit.slug,
						completed: false,
						topics: [],
					};
					progress.units.push(unitProgress);
					hasChanges = true;
				}

				for (const topic of unit.topics) {
					let topicProgress = unitProgress.topics.find((t) => t.topicId === topic.id);
					if (!topicProgress) {
						const isFirstTopicOfUnlockedUnit =
							unitProgress.unlocked && unit.topics[0].id === topic.id && unitProgress.topics.length === 0;

						topicProgress = {
							topicId: topic.id,
							topicSlug: topic.slug,
							unlocked: isFirstTopicOfUnlockedUnit,
							completed: false,
							progress: 0,
							subtopics: [],
						};
						unitProgress.topics.push(topicProgress);
						hasChanges = true;
					}

					for (const subtopic of topic.subtopics) {
						const exists = topicProgress.subtopics?.some((s) => s.subtopicId === subtopic.id);
						if (!exists) {
							topicProgress.subtopics?.push({
								subtopicId: subtopic.id,
								subtopicSlug: subtopic.slug,
								completed: false,
								unlocked: topicProgress.unlocked,
							});
							hasChanges = true;
						}
					}
				}
			}
		}

		if (hasChanges) {
			await this.progressRepo.update(progress);
		}

		return progress;
	}
}
