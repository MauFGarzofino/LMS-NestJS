import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { SubtopicProgress } from '../../subtopicprogress/domain/subtopic-progress.entity';
//import { Topic } from '../../topic/domain/topic.entity';  // Importa tu entidad Topic
import { UnitProgress } from '../../unitprogress/domain/unit-progress.entity';

@Entity()
export class TopicProgress {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  topic_id: string; // Clave foránea a Topic

  @Column()
  topic_slug: string;

  @Column({ default: false })
  completed: boolean;

  @Column({ default: false })
  unlocked: boolean;

  @Column({ type: 'timestamp', nullable: true })
  completedAt?: Date | null;

  // Relación ManyToOne con Topic
//   @ManyToOne(() => Topic, { eager: true }) // eager carga automática del Topic
//   @JoinColumn({ name: 'topic_id' }) // indica que 'topic_id' es la FK
//   topic: Topic;

  // Relación OneToMany con SubtopicProgress
  @OneToMany(
    () => SubtopicProgress,
    (subtopicProgress) => subtopicProgress.topicProgress,
    { cascade: true },
  )
  subtopicsProgress: SubtopicProgress[];

  // Relación ManyToOne con UnitProgress
  @ManyToOne(() => UnitProgress, (unitProgress) => unitProgress.topicsProgress)
  @JoinColumn({ name: 'unit_progress_id' })
  unitProgress: UnitProgress;

  constructor(partial?: Partial<TopicProgress>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}
