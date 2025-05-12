import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

@Schema({ timestamps: true })
export class FileResource {
	@Prop({ required: true })
	url: string;

	@Prop({ required: true })
	originalName: string;

	@Prop({ required: true })
	mimeType: string;

	@Prop({ required: true })
	size: number;

	@Prop({ required: true, enum: ['video', 'resource', 'task'] })
	context: 'video' | 'resource' | 'task';

	@Prop({ type: Types.ObjectId, ref: 'User' })
	uploaderId?: Types.ObjectId;

	@Prop({ type: Types.ObjectId, ref: 'Course' })
	courseId?: Types.ObjectId;

	@Prop({ type: Types.ObjectId, ref: 'Topic' })
	topicId?: Types.ObjectId;

	@Prop({ type: Types.ObjectId, ref: 'Progress' })
	progressId?: Types.ObjectId;

	@Prop()
	description?: string;

	@Prop({ default: Date.now })
	createdAt?: Date;

	@Prop({ default: Date.now })
	updatedAt?: Date;
}

export type FileResourceDocument = FileResource & Document;
export const FileResourceSchema = SchemaFactory.createForClass(FileResource);
export type FileResourceModel = Model<FileResourceDocument>;
