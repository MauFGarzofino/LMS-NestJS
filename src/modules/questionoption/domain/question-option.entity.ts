import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Question } from '../../question/domain/question.entity';

@Entity('question_options')
export class QuestionOption {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    text: string;

    @Column({ name: 'is_correct' })
    isCorrect: boolean;

    @ManyToOne(() => Question, (question) => question.options, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'question_id' })
    question: Question;

    constructor(partial?: Partial<QuestionOption>) {
        if (partial) {
            if (partial.id) this.id = partial.id;
            if (partial.text !== undefined) this.text = partial.text;
            if (partial.isCorrect !== undefined) this.isCorrect = partial.isCorrect;
            if (partial.question) this.question = partial.question;
        }
    }
}


