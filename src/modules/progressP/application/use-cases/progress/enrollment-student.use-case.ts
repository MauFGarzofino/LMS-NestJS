import { Inject, Injectable, NotFoundException, ConflictException } from '@nestjs/common';
//cambiar por el path correcto
import { COURSE_REPOSITORY } from 'src/modules/courseP/domain/course.repository';
//cambiar por el path correcto
import { CourseRepository } from 'src/modules/courseP/domain/course.repository';
//cambiar por el path correcto
import { EnrollmentCode } from 'src/modules/enrollmentcode/domain/enrollment-code.entity';
import { Progress } from '../../../domain/progress.entity';
import {
  PROGRESS_REPOSITORY,
  ProgressRepository,
} from '../../../domain/progress-repository';

@Injectable()
export class EnrollStudentUseCase {
  constructor(
    @Inject(COURSE_REPOSITORY)
    private readonly courseRepo: CourseRepository,

    @Inject(PROGRESS_REPOSITORY)
    private readonly progressRepo: ProgressRepository,
  ) {}

  async execute(userId: string, enrollmentCode: string): Promise<Progress> {
    // Verificar código de inscripción
    const codeEntity: EnrollmentCode | null = await this.courseRepo.findEnrollmentCodeByCode(
      enrollmentCode.toUpperCase(),
    );
    if (!codeEntity) throw new NotFoundException('Código de inscripción no válido');

    if (codeEntity.isActive === false) throw new NotFoundException('El curso ya no acepta inscripciones');

    // Verificar si el curso está asociado al código de inscripción
    const course = await this.courseRepo.findById(codeEntity.course.id);
    if (!course) throw new NotFoundException('Curso no encontrado');

    // Verificar si ya está inscrito
    const existingProgress = await this.progressRepo.existsByUserAndCourse(userId, codeEntity.course.id);
    if (existingProgress === true) throw new ConflictException('Ya estás inscrito en este curso');

    if (!course.unidades || course.unidades.length === 0) {
      throw new ConflictException('El curso no tiene unidades para iniciar el progreso');
    }

    const firstUnit = course.unidades[0];
    if (!firstUnit.topics || firstUnit.topics.length === 0) {
      throw new ConflictException('La primera unidad no tiene tópicos disponibles');
    }

    const firstTopic = firstUnit.topics[0];
    if (!firstTopic.subtopics || firstTopic.subtopics.length === 0) {
      throw new ConflictException('El primer tópico no tiene subtópicos disponibles');
    }

    // Crear el progreso solo con los campos que la interfaz espera
    const progress = await this.progressRepo.createProgress({
      userId,
      courseId: course.id,
      programId: course.programId,
    });

    return progress;
  }
}
