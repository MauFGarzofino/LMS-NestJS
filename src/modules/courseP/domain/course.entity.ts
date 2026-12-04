import {
	Entity,
	PrimaryColumn,
	Column,
	ManyToOne,
	OneToMany,
	JoinColumn,
	CreateDateColumn,
	UpdateDateColumn,
	BeforeInsert, OneToOne
} from 'typeorm';

import { generateSecureId } from 'src/modules/IDS/utils/custom-id';
import { MODULE_PREFIX } from 'src/modules/IDS/constants/module-prefix';

import { Program } from 'src/modules/program/domain/program.entity';
import { User } from 'src/modules/users/domain/user.entity';
import { Unidad } from 'src/modules/unidad/domain/unidad.entity';
import { Progress } from 'src/modules/progressP/domain/progress.entity';
import { EnrollmentCode } from 'src/modules/enrollmentcode/domain/enrollment-code.entity'; // Asegúrate de tener esta entidad

@Entity('courses')
export class Course {
	@PrimaryColumn()
	id: string;

	@BeforeInsert()
	setId() {
		if (!this.id) {
			this.id = generateSecureId(MODULE_PREFIX.COURSE);
		}
	}

	@Column()
	name: string;

	@Column({ unique: true })
	slug: string;

	@Column({ type: 'text', nullable: true })
	description?: string;

	@Column({ nullable: true })
	headerImage?: string;

	@Column({ default: true })
	isActive: boolean;

	@Column()
	programId: string;

	@Column({ nullable: true })
	teacherId?: string;

	@Column({ unique: true })
	enrollmentCodeId: string;

	@Column({ nullable: true })
	enrollmentCode?: string;

	@Column({ type: 'int' })
	academicLevel: number;

	@Column()
	academicPeriod: string;

	@Column({ nullable: true })
	subjectCode?: string;

	@Column({ type: 'int', nullable: true })
	group?: number;

	@Column('jsonb', { nullable: true })
	evaluationCriteria?: {
		code: string;
		quizWeight: number;
		taskWeight: number;
		finalExamWeight: number;
	};

	@CreateDateColumn()
	createdAt: Date;

	@UpdateDateColumn()
	updatedAt: Date;

	// --- Relaciones ---

	@ManyToOne(() => Program, (program) => program.courses)
	@JoinColumn({ name: 'programId' })
	program: Program;

	@ManyToOne(() => User, (user) => user.courses)
	@JoinColumn({ name: 'teacherId' })
	teacher?: User;

	@OneToMany(() => Unidad, (unidad) => unidad.course, { cascade: true })
	unidades: Unidad[];

	@OneToMany(() => Progress, (progress) => progress.course)
	progresses: Progress[];

	@OneToOne(() => EnrollmentCode)
	@JoinColumn({ name: 'enrollmentCodeId' })
	enrollmentCodeEntity: EnrollmentCode;

	constructor(partial?: Partial<Course>) {
		Object.assign(this, partial);
	}
}
