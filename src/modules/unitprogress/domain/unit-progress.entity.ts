import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { TopicProgress } from '../../topicprogress/domain/topic-progress.entity';
import { Progress } from '../../progressP/domain/progress.entity';

@Entity()
export class UnitProgress {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    unit_id: string; // Coincide con el id de la tabla Unit


    @Column({ default: false })
    completed: boolean;

    @Column({ default: false })
    unlocked: boolean;

    @Column({ type: 'timestamp', nullable: true })
    completedAt?: Date | null;

    // Relación OneToMany con TopicProgress
    @OneToMany(
        () => TopicProgress,
        (topicProgress) => topicProgress.unitProgress,
        { cascade: true },
    )
    topicsProgress: TopicProgress[];

    //Relación ManyToOne con Progress
      @ManyToOne(() => Progress, (progress) => progress.unitsProgress)
      @JoinColumn({ name: 'progress_id' })
      progress: Progress;

    // @ManyToOne(() => Unit, { eager: true }) // Carga automática del Unit
    // @JoinColumn({ name: 'unit_id' }) // Usa unit_id como FK
    // unit: Unit;


    constructor(partial?: Partial<UnitProgress>) {
        Object.assign(this, partial);
    }
}
