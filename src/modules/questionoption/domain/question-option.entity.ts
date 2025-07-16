import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, PrimaryColumn, BeforeInsert } from 'typeorm';
import { Question } from '../../question/domain/question.entity';
import { generateSecureId } from "src/modules/IDS/utils/custom-id";
import { MODULE_PREFIX } from 'src/modules/IDS/constants/module-prefix';

@Entity('question_options')
export class QuestionOption {
    @PrimaryColumn()
    id: string;
    @BeforeInsert()
    setId() {
        if (!this.id) {
            this.id = generateSecureId(MODULE_PREFIX.QUESTIONOPTION); // Módulo o tabla
        }
    }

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


