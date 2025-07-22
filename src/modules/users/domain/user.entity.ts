import {
	Entity,
	PrimaryGeneratedColumn,
	Column,
	CreateDateColumn,
	UpdateDateColumn,
	DeleteDateColumn,
	PrimaryColumn,
	BeforeInsert,
	OneToMany
} from 'typeorm';

import { generateSecureId } from "../../IDS/utils/custom-id";
import { MODULE_PREFIX } from 'src/modules/IDS/constants/module-prefix';
import { Progress } from 'src/modules/progressP/domain/progress.entity'; // IMPORTA LA ENTIDAD PROGRESS
import { Course } from 'src/modules/courseP/domain/course.entity'; // IMPORTA LA ENTIDAD COURSE

@Entity('users')
export class User {
	@PrimaryColumn()
	id: string;

	@BeforeInsert()
	setId() {
		if (!this.id) {
			this.id = generateSecureId(MODULE_PREFIX.USER);
		}
	}

	@Column()
	firstName: string;

	@Column()
	lastName: string;

	@Column({ unique: true })
	email: string;

	@Column({ nullable: true })
	photoUrl?: string;

	@Column({ unique: true })
	ci: string;

	@Column({ nullable: true })
	cu?: string;

	@Column({ type: 'date' })
	birthDate: Date;

	@Column()
	password: string;

	@Column('text', { array: true, default: [] })
	roles: string[];

	@Column({ nullable: true })
	phone?: string;

	@Column()
	city: string;

	@Column()
	country: string;

	@Column({ default: true })
	isActive: boolean;

	@CreateDateColumn()
	createdAt: Date;

	@UpdateDateColumn()
	updatedAt: Date;

	@DeleteDateColumn()
	deletedAt?: Date;

	@Column()
	gender: string;

	@Column({ nullable: true })
	profession?: string;

	@Column({ default: false })
	professional: boolean;

	@Column({ nullable: true })
	specialty?: string;

	@Column({ nullable: true })
	academicDegree?: string;

	@Column('text', { array: true, nullable: true })
	otherDegrees?: string[];

	@Column({ nullable: true })
	highSchool?: string;

	@Column({ type: 'date', nullable: true })
	degreeDate?: Date;

	@Column({ nullable: true })
	highSchoolDiplomaUrl?: string;

	@Column({ type: 'int', nullable: true })
	semester?: number;

	@Column('text', { array: true, nullable: true })
	programId?: string[];

	@Column({ default: true })
	defaultPassword?: boolean;

	// 👇 RELACIÓN OneToMany CON PROGRESS
	@OneToMany(() => Progress, progress => progress.user, { cascade: true })
	progresses: Progress[];
	@OneToMany(() => Course, (course) => course.teacher, { cascade: true })
	courses: Course[];

	constructor(partial?: Partial<User>) {
		if (partial) {
			this.id = partial.id ?? '';
			this.firstName = partial.firstName ?? '';
			this.lastName = partial.lastName ?? '';
			this.email = partial.email ?? '';
			this.photoUrl = partial.photoUrl;
			this.ci = partial.ci ?? '';
			this.cu = partial.cu;
			this.birthDate = partial.birthDate ? new Date(partial.birthDate) : new Date();
			this.password = partial.password ?? '';
			this.roles = Array.isArray(partial.roles) ? partial.roles : [];
			this.phone = partial.phone;
			this.city = partial.city ?? '';
			this.country = partial.country ?? '';
			this.isActive = partial.isActive ?? true;
			this.createdAt = partial.createdAt ?? new Date();
			this.updatedAt = partial.updatedAt ?? new Date();
			this.deletedAt = partial.deletedAt;
			this.gender = partial.gender ?? '';
			this.profession = partial.profession ?? '';
			this.professional = partial.professional ?? false;
			this.specialty = partial.specialty ?? '';
			this.academicDegree = partial.academicDegree ?? '';
			this.otherDegrees = Array.isArray(partial.otherDegrees)
				? partial.otherDegrees
				: partial.otherDegrees
					? [partial.otherDegrees]
					: [];
			this.highSchool = partial.highSchool ?? '';
			this.degreeDate = partial.degreeDate ? new Date(partial.degreeDate) : undefined;
			this.highSchoolDiplomaUrl = partial.highSchoolDiplomaUrl ?? '';
			this.semester = partial.semester ?? 1;
			this.programId = Array.isArray(partial.programId)
				? partial.programId
				: partial.programId
					? [partial.programId]
					: [];
			this.defaultPassword = partial.defaultPassword ?? true;
		}
	}

	get fullName(): string {
		return `${this.firstName} ${this.lastName}`;
	}
}
