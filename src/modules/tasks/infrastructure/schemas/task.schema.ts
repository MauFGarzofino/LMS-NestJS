import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { generateSlug } from 'src/utils/middleware/generate-slug.middleware';

@Schema({ timestamps: true })
export class Task {
	@Prop()
	courseSlug?: string;

	@Prop({ type: Types.ObjectId, ref: 'Course', required: true })
	courseId: Types.ObjectId;

	@Prop({})
	slug?: string;

	@Prop({ type: Types.ObjectId, ref: 'Unit', required: false })
	unitId?: Types.ObjectId;

	@Prop()
	unitSlug?: string;

	@Prop({ type: Types.ObjectId, ref: 'User', required: true })
	createdBy: Types.ObjectId;

	@Prop({ required: true })
	title: string;

	@Prop({ required: true })
	description: string;

	@Prop({ required: true })
	maxScore: number;

	@Prop({ required: true })
	dueDate: Date;

	@Prop({
		type: [{ type: Types.ObjectId, ref: 'FileResource' }],
		default: [],
	})
	resources: Types.ObjectId[];
}

export type TaskDocument = Task & Document;
export const TaskSchema = SchemaFactory.createForClass(Task);
export type TaskModel = Model<TaskDocument>;
TaskSchema.index({ courseId: 1, slug: 1 }, { unique: true });
TaskSchema.pre('save', function (next) {
	if (!this.isModified('title')) return next();
	this.slug = generateSlug(this.title);
	next();
});
