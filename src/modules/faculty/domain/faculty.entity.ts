import { PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Entity } from "typeorm";
import { Program } from "src/modules/program/domain/program.entity";

@Entity('faculties')
export class Faculty {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    name: string;

    @Column({ unique: true })
    shortName: string;

    @Column({ nullable: true })
    shieldImage?: string;

    @Column({ default: true })
    isActive: boolean;

    @OneToMany(() => Program, program => program.faculty)
    programs?: Program[];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @DeleteDateColumn()
    deletedAt: Date;

    constructor(props: Partial<Faculty>) {
        Object.assign(this, props);
    }
}
