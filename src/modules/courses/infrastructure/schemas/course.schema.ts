import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Model, Types } from 'mongoose';
import { Unit, UnitSchema } from './unit.schema';

@Schema({ timestamps: true })
export class Course {
	@Prop({ required: true, index: true })
	name: string;

	@Prop()
	description?: string;

	@Prop()
	image?: string;

	@Prop({ default: true, index: true })
	isActive: boolean;

	// Referencia a la tabla EnrollmentCode
	@Prop({ type: Types.ObjectId, ref: 'EnrollmentCode', index: true })
	enrollmentCodeId: Types.ObjectId;

	// Referencia a Carrera
	@Prop({ type: Types.ObjectId, ref: 'Major', required: true })
	majorId: Types.ObjectId;

	// Referencia a Usuario
	@Prop({ type: Types.ObjectId, required: true })
	teacherId: Types.ObjectId;

	@Prop({ type: [UnitSchema], default: [] })
	units: Unit[];

	@Prop({ type: Date, default: Date.now })
	createdAt: Date;

	@Prop({ type: Date, default: Date.now })
	updatedAt: Date;
}

export type CourseDocument = Course & Document;
export const CourseSchema = SchemaFactory.createForClass(Course);
export type CourseModel = Model<CourseDocument>;
