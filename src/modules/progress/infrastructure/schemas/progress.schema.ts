import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Model, Types } from 'mongoose';
import { UnitProgress, UnitProgressSchema } from './unit-progress.schema';

@Schema({ timestamps: true })
export class Progress {
	@Prop({ type: Types.ObjectId, required: true, index: true, ref: 'User' })
	userId: Types.ObjectId;

	@Prop({ type: Types.ObjectId, required: true, index: true, ref: 'Course' })
	courseId: Types.ObjectId;

	@Prop()
	courseSlug: string;

	@Prop({ type: Types.ObjectId, required: true, ref: 'Program' })
	programId: Types.ObjectId;

	@Prop({ default: () => new Date() })
	enrollmentDate: Date;

	@Prop({ default: 0 })
	overallProgress: number;

	@Prop({ default: 'En progreso' })
	state: 'En progreso' | 'Finalizado';

	@Prop({ default: 'active' })
	accessState: 'Activo' | 'Inactivo'; // Estado de inscripción del estudiante
	//     Puede seguir desbloqueando y viendo nuevas unidades/tópicos.
	// O solo puede acceder a lo ya registrado en su progreso.

	@Prop({ type: [UnitProgressSchema], default: [] })
	units: UnitProgress[];
}

export type ProgressDocument = Progress & Document;
export const ProgressSchema = SchemaFactory.createForClass(Progress);

// Índice compuesto
ProgressSchema.index({ userId: 1, courseId: 1 });

export type ProgressModel = Model<ProgressDocument>;
