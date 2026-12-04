import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';

import { User } from '../../users/domain/user.entity'; // Ajusta la ruta si tu entidad Usuario está en otro lugar
import { UnitProgress } from '../../unitprogress/domain/unit-progress.entity';
import { Course } from 'src/modules/courseP/domain/course.entity';


export type ProgressState = 'En progreso' | 'Finalizado';
export type AccessState = 'Activo' | 'Inactivo';

@Entity()
export class Progress {
  /* Identificador interno (UUID) */
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /* === Información de relación con Usuario === */
  @Column()
  userId: string;

  @ManyToOne(() => User, { eager: true })
  @JoinColumn({ name: 'userId' })
  user?: User; // <-- Opcional

  /* === Información del curso === */
  @Column()
  courseId: string;

  @Column()
  courseSlug: string;

  /* === Información del programa académico === */
  @Column()
  programId: string;

  /* === Metadatos de seguimiento === */
  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  enrollmentDate: Date;

  /* Avance global del curso (0 – 100 %) */
  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  overallProgress: number;

  /* Estado del curso para el estudiante */
  @Column({ type: 'varchar', default: 'En progreso' })
  state: ProgressState;

  /* Estado de acceso al curso */
  @Column({ type: 'varchar', default: 'Activo' })
  accessState: AccessState;

  /* === Relación con UnitProgress === */
  @OneToMany(() => UnitProgress, (unitProgress) => unitProgress.progress, { cascade: true })
  unitsProgress?: UnitProgress[]; // <-- Opcional

  @ManyToOne(() => Course, (course) => course.progresses, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'courseId' })
  course?: Course;

  /* Constructor opcional para carga rápida */
  constructor(partial?: Partial<Progress>) {
    Object.assign(this, partial);
  }
}
