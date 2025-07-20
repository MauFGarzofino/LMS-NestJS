import { Entity, PrimaryColumn, Column, BeforeInsert, OneToMany } from 'typeorm';
import { Expose } from 'class-transformer';
import { generateSecureId } from 'src/modules/IDS/utils/custom-id';
import { MODULE_PREFIX } from 'src/modules/IDS/constants/module-prefix';
// import { Topic } from 'src/topic/domain/topic.entity'; // Se importará al activar la relación

@Entity('unidades') // Nombre de la tabla en la BD
export class Unidad {
  @PrimaryColumn()
  id: string;

  @BeforeInsert()
  setId() {
    if (!this.id) {
      this.id = generateSecureId(MODULE_PREFIX.UNIDAD);
    }
  }

  @Column()
  @Expose()
  title: string;

  @Column()
  @Expose()
  slug: string;

  @Column({ type: 'text', nullable: true })
  @Expose()
  description?: string;

  @Column({ type: 'int' })
  @Expose()
  order: number;

  @Column({ name: 'course_id' }) // La FK a la tabla de Cursos
  courseId: string;

  /*
  // Relación: Una Unidad tiene muchos Tópicos
  @OneToMany(() => Topic, (topic) => topic.unidad, { cascade: true })
  topics: Topic[];
  */
  
  constructor(partial?: Partial<Unidad>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}