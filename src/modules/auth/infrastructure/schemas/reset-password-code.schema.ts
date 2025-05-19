import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Model } from 'mongoose';

@Schema({ timestamps: true })
export class ResetPasswordCode {
	@Prop({ required: true, unique: true })
	email: string;

	@Prop({ required: true })
	code: string;

	@Prop({ required: true })
	expiresAt: Date;

	@Prop({ default: false })
	used: boolean;

	@Prop({ default: () => new Date() })
	createdAt: Date;
}

export type ResetPasswordCodeDocument = ResetPasswordCode & Document;
export const ResetPasswordCodeSchemaDef = SchemaFactory.createForClass(ResetPasswordCode);
export type ProgressModel = Model<ResetPasswordCodeDocument>;
