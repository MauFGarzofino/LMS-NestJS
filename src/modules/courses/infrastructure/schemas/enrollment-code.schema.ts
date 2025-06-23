import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types, Model } from 'mongoose';

@Schema({ timestamps: true })
export class EnrollmentCode {
	@Prop() // Falta más información de la vista sobre cómo se inscribe un estudiante a un curso
	code: string;

	@Prop({ type: Types.ObjectId, ref: 'Course', required: true })
	courseId: Types.ObjectId;

	@Prop({ default: true })
	isActive: boolean;

	@Prop({ type: Date, default: Date.now })
	createdAt: Date;

	@Prop({ type: Date, default: Date.now })
	updatedAt: Date;
}

export type EnrollmentCodeDocument = EnrollmentCode & Document;
export const EnrollmentCodeSchema = SchemaFactory.createForClass(EnrollmentCode);
export type EnrollmentCodeModel = Model<EnrollmentCodeDocument>;
