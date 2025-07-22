import { Inject, Injectable, NotFoundException, ConflictException } from '@nestjs/common';
//cambiar por el path correcto
import { COURSE_REPOSITORY } from 'src/modules/courseP/domain/course.repository';
//cambiar por el path correcto
import { CourseServiceInterface } from 'src/modules/courses/domain/interfaces/course-service.interface';
//cambiar por el path correcto
import { EnrollmentCode } from 'src/modules/courses/domain/entities/enrollment-code.entity';
import { Progress } from '../../../domain/progress.entity';
import {
  PROGRESS_REPOSITORY,
  ProgressRepository,
} from '../../../domain/progress-repository';

@Injectable()
export class EnrollStudentUseCase {
  constructor(
    @Inject(COURSE_REPOSITORY)
    private readonly courseRepo: CourseServiceInterface,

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
    const course = await this.courseRepo.findById(codeEntity.courseId);
    if (!course) throw new NotFoundException('Curso no encontrado');

    // Verificar si ya está inscrito
    const existingProgress = await this.progressRepo.existsByUserAndCourse(userId, codeEntity.courseId);
    if (existingProgress === true) throw new ConflictException('Ya estás inscrito en este curso');

    if (!course.units || course.units.length === 0) {
      throw new ConflictException('El curso no tiene unidades para iniciar el progreso');
    }

    const firstUnit = course.units[0];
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
