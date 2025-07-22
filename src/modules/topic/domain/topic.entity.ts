import { Entity, PrimaryColumn, Column, BeforeInsert, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Expose } from 'class-transformer';
import { generateSecureId } from 'src/modules/IDS/utils/custom-id';
import { MODULE_PREFIX } from 'src/modules/IDS/constants/module-prefix';
import { Unidad } from 'src/modules/unidad/domain/unidad.entity';
import { Subtopic } from 'src/modules/subtopic/domain/subtopic.entity';

@Entity('topics')
export class Topic {
  @PrimaryColumn()
  id: string;

  @BeforeInsert()
  setId() {
    if (!this.id) {
      this.id = generateSecureId(MODULE_PREFIX.TOPIC);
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
  
  @Column({ name: 'unidad_id' })
  unidadId: string;

  
  // Relación: Muchos Tópicos pertenecen a una Unidad
  @ManyToOne(() => Unidad, (unidad) => unidad.topics, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'unidad_id' })
  unidad: Unidad;
  

  
  // Relación: Un Tópico tiene muchos Subtópicos
  @OneToMany(() => Subtopic, (subtopic) => subtopic.topic, { cascade: true })
  subtopics: Subtopic[];
  
  
  constructor(partial?: Partial<Topic>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}