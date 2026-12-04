import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Subtopic } from 'src/modules/subtopic/domain/subtopic.entity';
import { TopicProgress } from '../../topicprogress/domain/topic-progress.entity';
import { forwardRef } from '@nestjs/common';

@Entity()
export class SubtopicProgress {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  subtopic_id: string;

  @Column()
  subtopic_slug: string;

  @Column({ default: false })
  completed: boolean;

  @Column({ default: false })
  unlocked: boolean;

  @Column({ type: 'timestamp', nullable: true })
  completedAt?: Date;

  @Column()
  topic_progress_id: string; // Nueva columna explícita como FK

  @ManyToOne(() => TopicProgress, topicProgress => topicProgress.subtopicsProgress)
  @JoinColumn({ name: 'topic_progress_id' })
  topicProgress: TopicProgress;

  @ManyToOne(() => Subtopic, { eager: true })
  @JoinColumn({ name: 'subtopic_id' })
  subtopic: Subtopic;

  constructor(partial?: Partial<SubtopicProgress>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}
