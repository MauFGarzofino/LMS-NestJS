import { Expose } from 'class-transformer';

export class EnrolledCourseDto {
  @Expose()
  id: string;

  @Expose()
  courseId: string;

  @Expose()
  courseSlug: string;

  @Expose()
  name: string;

  @Expose()
  state: 'En progreso' | 'Finalizado';

  @Expose()
  overallProgress: number;

  @Expose()
  enrollmentDate: Date;
}
