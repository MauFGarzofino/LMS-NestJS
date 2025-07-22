import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CourseRepositoryInterface } from 'src/modules/courses/domain/interfaces/course-repository';
import { COURSES_REPOSITORY } from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
  PROGRAMS_REPOSITORY,
  ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';

import { Progress } from '../../../domain/progress.entity';
import {
  PROGRESS_REPOSITORY,
  ProgressRepository,
} from '../../../domain/progress-repository';

import { UnitProgress } from 'src/modules/unitprogress/domain/unit-progress.entity';
import { TopicProgress } from 'src/modules/topicprogress/domain/topic-progress.entity';
import { SubtopicProgress } from 'src/modules/subtopicprogress/domain/subtopic-progress.entity';

@Injectable()
export class GetProgressByUserAndCourseUseCase {
  constructor(
    @Inject(PROGRESS_REPOSITORY)
    private readonly progressRepo: ProgressRepository,

    @Inject(COURSES_REPOSITORY)
    private readonly courseRepo: CourseRepositoryInterface,

    @Inject(PROGRAMS_REPOSITORY)
    private readonly programRepo: ProgramRepositoryInterface,
  ) {}

  async execute(userId: string, programAcronym: string, courseSlug: string): Promise<Progress> {
    const program = await this.programRepo.findByAcronym(programAcronym);
    if (!program) throw new NotFoundException('Programa académico no encontrado');

    const course = await this.courseRepo.findBySlugAndProgramId(courseSlug, program.id);
    if (!course || !course.units) throw new NotFoundException('Curso o unidades no encontrados');

    const progress = await this.progressRepo.getProgressByUserAndCourse(userId, course.id);
    if (!progress) throw new NotFoundException('No se encontró el progreso del curso');

    // Aseguramos que unitsProgress esté inicializado
    if (!progress.unitsProgress) progress.unitsProgress = [];

    let hasChanges = false;

    for (const unit of course.units) {
      let unitProgress = progress.unitsProgress.find((u) => u.unit_id === unit.id);

      if (!unitProgress) {
        unitProgress = new UnitProgress({
          unit_id: unit.id,
          completed: false,
          unlocked: progress.unitsProgress.length === 0,
          topicsProgress: [],
          progress: progress,
        });
        progress.unitsProgress.push(unitProgress);
        hasChanges = true;
      }

      if (!unit.topics) continue;

      for (const topic of unit.topics) {
        let topicProgress = unitProgress.topicsProgress?.find((t) => t.topic_id === topic.id);

        if (!topicProgress) {
          topicProgress = new TopicProgress({
            topic_id: topic.id,
            topic_slug: topic.slug,
            completed: false,
            unlocked: unitProgress.unlocked && topic.id === unit.topics[0].id,
            subtopicsProgress: [],
            unitProgress: unitProgress,
          });
          unitProgress.topicsProgress.push(topicProgress);
          hasChanges = true;
        }

        if (!topic.subtopics) continue;

        for (const subtopic of topic.subtopics) {
          const exists = topicProgress.subtopicsProgress?.some((s) => s.subtopic_id === subtopic.id);
          if (!exists) {
            const subtopicProgress = new SubtopicProgress({
              subtopic_id: subtopic.id,
              subtopic_slug: subtopic.slug,
              completed: false,
              unlocked: topicProgress.unlocked,
              topicProgress: topicProgress,
            });
            topicProgress.subtopicsProgress.push(subtopicProgress);
            hasChanges = true;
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
