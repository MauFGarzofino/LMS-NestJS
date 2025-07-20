import {
  Entity,
  PrimaryColumn,
  Column,
  BeforeInsert,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Expose } from 'class-transformer';
import { SubtopicType, SubtopicCompletionType } from './subtopic.enums';

// Asumimos que tienes utilidades similares a las de tu ejemplo
import { generateSecureId } from 'src/modules/IDS/utils/custom-id';
import { MODULE_PREFIX } from 'src/modules/IDS/constants/module-prefix';

// Asumimos que estas entidades existirán en el futuro para las relaciones
// import { Topic } from 'src/modules/topic/domain/topic.entity';
// import { Question } from 'src/modules/question/domain/question.entity';

@Entity('subtopics')
export class Subtopic {
  @PrimaryColumn()
  id: string;

  /**
   * Genera un ID personalizado antes de que la entidad sea insertada en la BD.
   */
  @BeforeInsert()
  setId() {
    if (!this.id) {
      this.id = generateSecureId(MODULE_PREFIX.SUBTOPIC); // Usamos un prefijo para Subtopic
    }
  }

  @Column()
  @Expose()
  title: string;

  @Column()
  @Expose()
  slug: string;

  @Column({ type: 'text', nullable: true }) // 'text' para descripciones largas
  @Expose()
  description?: string;

  @Column({ type: 'int' })
  @Expose()
  order: number;

  @Column({
    type: 'enum',
    enum: SubtopicType,
    default: SubtopicType.LESSON,
  })
  @Expose()
  type: SubtopicType;

  @Column({
    name: 'completion_type',
    type: 'enum',
    enum: SubtopicCompletionType,
    default: SubtopicCompletionType.AUTOMATIC,
  })
  @Expose()
  completionType: SubtopicCompletionType;

  @Column({ name: 'video_url', nullable: true })
  @Expose()
  videoUrl?: string;

  @Column({ name: 'download_url', nullable: true })
  @Expose()
  downloadUrl?: string;

  @Column({ type: 'text', nullable: true })
  @Expose()
  content?: string;
  
  // --- Relaciones ---

  // Clave foránea para la relación con Topic
  @Column({ name: 'topic_id' })
  topicId: string;

  /*
  // Relación Muchos a Uno: Muchos Subtopics pertenecen a un Topic
  @ManyToOne(() => Topic, (topic) => topic.subtopics, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'topic_id' }) // Especifica la columna de la clave foránea
  topic: Topic;
  */
  
  /*
  // Relación Uno a Muchos: Un Subtopic puede tener muchas Questions
  @OneToMany(() => Question, (question) => question.subtopic, { cascade: true })
  questions: Question[];
  */


  constructor(partial?: Partial<Subtopic>) {
    // Este constructor permite crear una instancia con datos parciales
    if (partial) {
      Object.assign(this, partial);
    }
  }
}