import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

@Schema({ timestamps: true })
export class FileResource {
	@Prop({})
	title?: string;

	@Prop({ required: true })
	filename: string;

	@Prop({ required: true })
	originalName: string;

	@Prop({ required: true })
	mimeType: string;

	@Prop({ required: true })
	sizeInBytes: number;

	@Prop({ required: true })
	sizeInMb: number;

	@Prop({ required: true, enum: ['subtopic', 'resource', 'task', 'course-image', 'profile'] })
	context: 'subtopic' | 'resource' | 'task' | 'course-image' | 'profile';

	@Prop({ type: Types.ObjectId, ref: 'User' })
	uploaderId: Types.ObjectId;

	@Prop({ type: Types.ObjectId, ref: 'Course' })
	courseId?: Types.ObjectId;

	@Prop({ type: Types.ObjectId, ref: 'Unit' })
	unitId?: Types.ObjectId;

	@Prop({ type: Types.ObjectId, ref: 'Topic' })
	topicId?: Types.ObjectId;

	@Prop({ type: Types.ObjectId, ref: 'Subtopic' })
	subtopicId?: Types.ObjectId;

	@Prop({ type: Types.ObjectId, ref: 'Task' })
	taskId?: Types.ObjectId;

	@Prop({ type: Types.ObjectId, ref: 'Progress' })
	progressId?: Types.ObjectId;

	@Prop()
	description?: string;
}

export type FileResourceDocument = FileResource & Document;
export const FileResourceSchema = SchemaFactory.createForClass(FileResource);
export type FileResourceModel = Model<FileResourceDocument>;
