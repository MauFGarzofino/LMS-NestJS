import { Expose, Type } from 'class-transformer';
//import { UnitProgressResponseDto } from './unit-progress-response.dto';

export class ProgressResponseDto {
  @Expose()
  id: string;

  @Expose()
  userId: string;

  @Expose()
  courseId: string;

  @Expose()
  courseSlug: string;

  @Expose()
  programId: string;

  @Expose()
  enrollmentDate: Date;

  @Expose()
  overallProgress?: number;

  @Expose()
  state: 'En progreso' | 'Finalizado';

  @Expose()
  accessState: 'Activo' | 'Inactivo';

//   @Expose()
//   @Type(() => UnitProgressResponseDto)
//   units: UnitProgressResponseDto[];
}
