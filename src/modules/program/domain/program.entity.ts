import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn, OneOrMore, OneToMany } from 'typeorm';
import { ProgramType, PostgraduateLevel, StudyModality } from './program.enum';
import { Faculty } from 'src/modules/faculty/domain/faculty.entity';
import { Course } from 'src/modules/courseP/domain/course.entity';

@Entity('programs')
export class Program {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column()
    acronym: string;

    @Column({ nullable: true })
    description?: string;

    @Column({ nullable: true })
    headerImage?: string;

    @Column({ default: true })
    isActive: boolean;

    @Column({ type: 'enum', enum: ProgramType })
    programType: ProgramType;

    @Column({ type: 'enum', enum: PostgraduateLevel, nullable: true })
    postgraduateLevel?: PostgraduateLevel;

    @Column({ type: 'enum', enum: StudyModality })
    studyModality: StudyModality;

    @Column({ nullable: true })
    durationYears?: number;

    @Column({ nullable: true })
    durationMonths?: number;

    @ManyToOne(() => Faculty)
    @JoinColumn({ name: 'facultyId' })
    faculty: Faculty;

    @Column()
    facultyId: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @OneToMany(() => Course, (course) => course.program)
    courses: Course[];

    constructor(partial: Partial<Program>) {
        Object.assign(this, partial);
    }
}
