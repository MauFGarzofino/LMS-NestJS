import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Model, Types } from 'mongoose';
import { PostgraduateLevel, ProgramType, StudyModality } from '../../domain/enums/program.enum';

@Schema({ timestamps: true })
export class ProgramSchemaClass {
	@Prop({ type: Types.ObjectId, ref: 'Faculty', required: true })
	facultyId: Types.ObjectId;

	@Prop({ required: true })
	name: string;

	@Prop({ required: true, unique: true })
	acronym: string;

	@Prop()
	description?: string;

	@Prop()
	headerImage?: string;

	@Prop({ default: true })
	isActive: boolean;

	@Prop({ type: Number, min: 1, max: 10 })
	durationYears?: number;

	@Prop({ type: Number, min: 1, max: 12 })
	durationMonths?: number;

	@Prop({ required: true, enum: ProgramType })
	programType: ProgramType;

	@Prop({ enum: PostgraduateLevel })
	postgraduateLevel?: PostgraduateLevel;

	@Prop({ enum: StudyModality, required: true })
	studyModality: StudyModality;

	@Prop({ type: Date, default: Date.now })
	createdAt: Date;

	@Prop({ type: Date, default: Date.now })
	updatedAt: Date;
}

export type ProgramDocument = ProgramSchemaClass & Document;
export const ProgramSchema = SchemaFactory.createForClass(ProgramSchemaClass);
export type ProgramModel = Model<ProgramDocument>;
