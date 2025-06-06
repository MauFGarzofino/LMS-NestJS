import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Model } from 'mongoose';

@Schema({ timestamps: true })
export class FacultySchemaClass {
	@Prop({ required: true, unique: true })
	name: string;

	@Prop({ required: true, unique: true })
	shortName: string;

	@Prop()
	shieldUrl?: string;

	@Prop({ default: true })
	isActive: boolean;

	@Prop({ type: Date, default: Date.now })
	createdAt: Date;

	@Prop({ type: Date, default: Date.now })
	updatedAt: Date;
}

export type FacultyDocument = FacultySchemaClass & Document;
export const FacultySchema = SchemaFactory.createForClass(FacultySchemaClass);
export type FacultyModel = Model<FacultyDocument>;
