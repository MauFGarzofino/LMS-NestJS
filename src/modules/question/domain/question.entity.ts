import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  PrimaryColumn,
  BeforeInsert,
} from 'typeorm';
//import { Subtopic } from 'src/modules/courses/domain/subtopic.entity'; // Ajusta el path real
import { QuestionOption } from '../../questionoption/domain/question-option.entity';
import { Expose } from 'class-transformer';
import { generateSecureId } from "src/modules/IDS/utils/custom-id";
import { MODULE_PREFIX } from 'src/modules/IDS/constants/module-prefix';

@Entity('questions')
export class Question {
  @PrimaryColumn()
  id: string;
  @BeforeInsert()
  setId() {
    if (!this.id) {
      this.id = generateSecureId(MODULE_PREFIX.QUESTION); // Módulo o tabla
    }
  }

  @Column()
  @Expose()
  title: string;

  @Column({ name: 'question_text' })
  @Expose()
  questionText: string;

  // Clave foránea hacia Subtopic
  @Column({ name: 'subtopic_id' })
  @Expose()
  subtopicId: string;

  //   @ManyToOne(() => Subtopic, (subtopic) => subtopic.questions, {
  //     onDelete: 'CASCADE',
  //   })
  //   @JoinColumn({ name: 'subtopic_id' })
  //   subtopic: Subtopic;

  //   Relación con QuestionOption
  @OneToMany(() => QuestionOption, (option) => option.question, {
    cascade: true,
  })
  options: QuestionOption[];

  constructor(partial?: Partial<Question>) {
    if (partial) {
      if (partial.id) this.id = partial.id;
      if (partial.title !== undefined) this.title = partial.title;
      if (partial.questionText !== undefined)
        this.questionText = partial.questionText;
      //if (partial.subtopicId) this.subtopicId = partial.subtopicId;
    }
  }
}
