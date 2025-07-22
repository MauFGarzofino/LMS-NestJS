import {
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import {
  PROGRESS_REPOSITORY,
  ProgressRepository,
} from '../../../domain/progress-repository';
import { CompletionStrategyFactory } from '../../strategies/completion-strategy-factory';
import { CompleteSubtopicDto } from '../../../presentation/dtos/complete-subtopic.dto';
import { Progress } from '../../../domain/progress.entity';

import { COURSE_REPOSITORY } from 'src/modules/courseP/domain/course.repository';
import { CourseRepository } from 'src/modules/courseP/domain/course.repository';


//Mauricio: Cambiar el import de ProgramRepositoryInterface para que coincida con la nueva ruta
import {
  PROGRAMS_REPOSITORY,
  ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';

@Injectable()
export class CompleteSubtopicUseCase {
  constructor(
    @Inject(COURSE_REPOSITORY)
    private readonly courseRepo: CourseRepository,

    @Inject(PROGRAMS_REPOSITORY)
    private readonly programRepo: ProgramRepositoryInterface,

    private readonly strategyFactory: CompletionStrategyFactory,

    @Inject(PROGRESS_REPOSITORY)
    private readonly progressRepo: ProgressRepository,
  ) {}

  async execute(dto: CompleteSubtopicDto): Promise<Progress> {
    const {
      userId,
      programAcronym,
      courseSlug,
      unitSlug,
      topicSlug,
      subtopicSlug,
      payload,
    } = dto;

    // 1. Buscar programa
    const program = await this.programRepo.findByAcronym(programAcronym);
    if (!program) throw new NotFoundException('Programa académico no encontrado');

    // 2. Buscar curso
    const course = await this.courseRepo.findBySlugAndProgramId(courseSlug, program.id);
    if (!course) throw new NotFoundException('Curso no encontrado');

    // 3. Buscar unidad
    const unit = course.unidades?.find((u) => u.slug === unitSlug);
    if (!unit) throw new NotFoundException('Unidad no encontrada');

    // 4. Buscar tópico
    const topic = unit.topics?.find((t) => t.slug === topicSlug);
    if (!topic) throw new NotFoundException('Tópico no encontrado');

    // 5. Buscar subtópico
    const subtopic = topic.subtopics?.find((s) => s.slug === subtopicSlug);
    if (!subtopic) throw new NotFoundException('Subtópico no encontrado');

    // 6. Verificar progreso del usuario
    const progress = await this.progressRepo.getProgressByUserAndCourse(userId, course.id);
    if (!progress) throw new ForbiddenException('No tienes progreso en este curso');

    // 7. Verificar progreso de la unidad
    const unitProgress = progress.unitsProgress?.find((u) => u.unit_id === unit.id);
    if (!unitProgress || !unitProgress.unlocked) {
      throw new ForbiddenException('Unidad no desbloqueada');
    }

    // 8. Verificar progreso del tópico
    const topicProgress = unitProgress.topicsProgress?.find((t) => t.topic_id === topic.id);
    if (!topicProgress || !topicProgress.unlocked) {
      throw new ForbiddenException('Tópico no desbloqueado');
    }

    // 9. Verificar progreso del subtópico
    const subtopicProgress = topicProgress.subtopicsProgress?.find(
      (s) => s.subtopic_id === subtopic.id,
    );

    if (!subtopicProgress || !subtopicProgress.unlocked) {
      throw new ForbiddenException('Subtópico no desbloqueado');
    }

    // 10. Ejecutar estrategia de completado (AUTOMATIC, QUIZ, DOWNLOAD)
    const updatedProgress = await this.strategyFactory
      .getStrategy(subtopic.completionType)
      .validateAndComplete({
        userId,
        courseId: course.id,
        unitId: unit.id,
        topicId: topic.id,
        subtopic,
        payload,
      });

    return updatedProgress;
  }
}
