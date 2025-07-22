import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Subtopic } from 'src/modules/subtopic/domain/subtopic.entity'; // Ajusta la ruta
import { TopicProgress } from '../../topicprogress/domain/topic-progress.entity'; // Ajusta la ruta

@Entity()
export class SubtopicProgress {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  subtopic_id: string; // Coincide con _id de Subtópico

  @Column()
  subtopic_slug: string;

  @Column({ default: false })
  completed: boolean;

  @Column({ default: false })
  unlocked: boolean;
  
  @Column({ type: 'timestamp', nullable: true })  // <--- Aquí
  completedAt?: Date;


  @ManyToOne(() => TopicProgress, topicProgress => topicProgress.subtopicsProgress)
  topicProgress: TopicProgress;

  @ManyToOne(() => Subtopic, { eager: true }) // Vincula directamente a Subtopic
  @JoinColumn({ name: 'subtopic_id' })
  subtopic: Subtopic;

  // Constructor único con parámetro opcional
  constructor(partial?: Partial<SubtopicProgress>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}