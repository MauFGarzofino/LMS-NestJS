import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { SubtopicProgress } from '../../subtopicprogress/domain/subtopic-progress.entity';
import { Topic } from 'src/modules/topic/domain/topic.entity';
import { UnitProgress } from '../../unitprogress/domain/unit-progress.entity';

@Entity('topic_progress') // Nombre explícito de tabla (recomendado)
export class TopicProgress {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /**
   * FK explícita hacia Topic.
   * Coincide con el @JoinColumn de la relación ManyToOne de abajo.
   */
  @Column()
  topic_id: string;

  @Column()
  topic_slug: string;

  @Column({ default: false })
  completed: boolean;

  @Column({ default: false })
  unlocked: boolean;

  @Column({ type: 'timestamp', nullable: true })
  completedAt?: Date | null;

  /**
   * Opcional: expón la FK hacia UnitProgress si necesitas consultarla sin cargar la relación.
   * Si prefieres que TypeORM la cree automáticamente, puedes eliminar esta columna.
   */
  @Column({ nullable: true })
  unit_progress_id?: string;

  /* -------------------- RELACIONES -------------------- */

  // ManyToOne con Topic (propietario de la FK topic_id)
  @ManyToOne(() => Topic, { eager: true })
  @JoinColumn({ name: 'topic_id' })
  topic: Topic;

  // OneToMany con SubtopicProgress (lado inverso; NO lleva JoinColumn aquí)
  @OneToMany(
    () => SubtopicProgress,
    (subtopicProgress) => subtopicProgress.topicProgress,
    { cascade: true },
  )
  subtopicsProgress: SubtopicProgress[];

  // ManyToOne con UnitProgress (propietario de la FK unit_progress_id)
  @ManyToOne(() => UnitProgress, (unitProgress) => unitProgress.topicsProgress, {
    nullable: true,
  })
  @JoinColumn({ name: 'unit_progress_id' })
  unitProgress?: UnitProgress;

  constructor(partial?: Partial<TopicProgress>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}
