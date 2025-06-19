import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { generateSlug } from 'src/utils/middleware/generate-slug.middleware';

@Schema({ timestamps: true })
export class Task {
	@Prop({ required: true })
	title: string;

	@Prop({})
	slug?: string;

	@Prop({ required: true })
	description: string;

	@Prop({ required: true })
	dueDate: Date;

	@Prop({ required: true })
	maxScore: number;

	@Prop({ type: Types.ObjectId, ref: 'Course', required: true })
	courseId: Types.ObjectId;

	@Prop()
	courseSlug?: string;

	@Prop({ type: Types.ObjectId, ref: 'Unit', required: false })
	unitId?: Types.ObjectId;

	@Prop()
	unitSlug?: string;

	@Prop({
		type: [{ type: Types.ObjectId, ref: 'FileResource' }],
		default: [],
	})
	resources: Types.ObjectId[];

	@Prop({ type: Types.ObjectId, ref: 'User', required: true })
	createdBy: Types.ObjectId;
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
